import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Address,
  AddressDocument,
  Campaign,
  Order,
  OrderDocument,
  Product,
  ProductDocument,
} from '../common/schemas';
import { CampaignsService } from '../campaigns/campaigns.service';
import { ShippingService } from '../shipping/shipping.service';
import { CreateOrderDto } from './dto/create-order.dto';

type EnrichedOrderItem = {
  productId: Types.ObjectId;
  variantId?: Types.ObjectId;
  quantity: number;
  unitPrice: number;
  discount: number;
  campaign?: Campaign | null;
};

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<OrderDocument>,
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
    @InjectModel(Address.name)
    private readonly addressModel: Model<AddressDocument>,
    private readonly campaignsService: CampaignsService,
    private readonly shippingService: ShippingService,
  ) {}

  async create(userId: string, payload: CreateOrderDto) {
    const address = await this.addressModel
      .findOne({
        _id: new Types.ObjectId(payload.addressId),
        userId,
      })
      .lean()
      .exec();
    if (!address) {
      throw new NotFoundException('Address not found');
    }

    const productIds = payload.items.map((item) => item.productId);
    const products = await this.productModel
      .find({ _id: { $in: productIds } })
      .lean()
      .exec();
    const productMap = new Map(
      products.map((product) => [product._id.toString(), product]),
    );

    const itemSummaries: EnrichedOrderItem[] = await Promise.all(
      payload.items.map(async (item) => {
        const product = productMap.get(item.productId);
        if (!product) {
          throw new NotFoundException(`Product ${item.productId} not found`);
        }
        const pricedProduct =
          await this.campaignsService.attachCampaignPricing(product);
        const finalPrice = pricedProduct.pricing.finalPrice;
        const discount =
          (pricedProduct.pricing.salePrice ?? product.price) - finalPrice;
        return {
          productId: product._id,
          variantId: item.variantId
            ? new Types.ObjectId(item.variantId)
            : undefined,
          quantity: item.quantity,
          unitPrice: finalPrice,
          discount: Math.max(discount, 0),
          campaign: pricedProduct.pricing.campaign,
        };
      }),
    );

    const subtotal = itemSummaries.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );

    const quote = await this.shippingService.quote({
      latitude: address.location?.coordinates?.[1] ?? 0,
      longitude: address.location?.coordinates?.[0] ?? 0,
    });

    const order = await this.orderModel.create({
      userId,
      items: itemSummaries.map(({ campaign, ...item }) => item),
      subtotal,
      total: subtotal + quote.fee,
      shippingFee: quote.fee,
      paymentMethod: payload.paymentMethod,
      shippingAddressSnapshot: {
        fullName: address.fullName,
        phone: address.phone,
        street: address.street,
        district: address.district,
        city: address.city,
        country: address.country,
      },
      campaignId: (itemSummaries.find((item) => item.campaign)?.campaign as any)
        ?._id,
    });
    return order;
  }

  findByUser(userId: string) {
    return this.orderModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .lean()
      .exec();
  }

  findAll() {
    return this.orderModel.find().sort({ createdAt: -1 }).lean().exec();
  }
}
