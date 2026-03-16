import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, Types } from 'mongoose';
import {
  Banner,
  BannerDocument,
  Brand,
  BrandDocument,
  Category,
  CategoryDocument,
  Product,
  ProductDocument,
} from '../common/schemas';
import { CampaignsService } from '../campaigns/campaigns.service';
import { ProductFilterDto } from './dto/product-filter.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
    @InjectModel(Category.name)
    private readonly categoryModel: Model<CategoryDocument>,
    @InjectModel(Brand.name)
    private readonly brandModel: Model<BrandDocument>,
    @InjectModel(Banner.name)
    private readonly bannerModel: Model<BannerDocument>,
    private readonly campaignsService: CampaignsService,
  ) {}

  async findAll(filters: ProductFilterDto) {
    const { page = 1, limit = 12, search, categories, brands } = filters;
    const query: FilterQuery<ProductDocument> = {};

    if (search) {
      query.$text = { $search: search };
    }

    if (categories?.length) {
      query.categoryIds = { $in: categories };
    }

    if (brands?.length) {
      query.brandId = { $in: brands };
    }

    const products = await this.productModel
      .find(query)
      .limit(limit)
      .skip((page - 1) * limit)
      .lean()
      .exec();

    const enriched = await Promise.all(
      products.map((product) =>
        this.campaignsService.attachCampaignPricing(product),
      ),
    );

    return {
      data: enriched,
      meta: { page, limit },
    };
  }

  async findBySlug(slug: string) {
    const product = await this.productModel.findOne({ slug }).lean().exec();
    if (!product) {
      return null;
    }
    return this.campaignsService.attachCampaignPricing(product);
  }

  findCategories() {
    return this.categoryModel.find().lean().exec();
  }

  findBrands() {
    return this.brandModel.find().lean().exec();
  }

  findHeroBanners() {
    return this.bannerModel.find().sort({ priority: -1 }).lean().exec();
  }

  // --- Admin CRUD ---

  async createProduct(payload: CreateProductDto) {
    const slug =
      payload.slug ??
      payload.name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]/g, '');
    const product = new this.productModel({
      ...payload,
      slug,
      categoryIds: payload.categoryIds.map((id) => new Types.ObjectId(id)),
      brandId: payload.brandId
        ? new Types.ObjectId(payload.brandId)
        : undefined,
    });
    return product.save();
  }

  async updateProduct(id: string, payload: UpdateProductDto) {
    const update: Record<string, unknown> = { ...payload };
    if (payload.categoryIds) {
      update.categoryIds = payload.categoryIds.map(
        (cid) => new Types.ObjectId(cid),
      );
    }
    if (payload.brandId) {
      update.brandId = new Types.ObjectId(payload.brandId);
    }
    const updated = await this.productModel
      .findByIdAndUpdate(id, update, { new: true })
      .lean()
      .exec();
    if (!updated) {
      throw new NotFoundException('Product not found');
    }
    return updated;
  }

  async deleteProduct(id: string) {
    const result = await this.productModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('Product not found');
    }
    return { deleted: true };
  }
}
