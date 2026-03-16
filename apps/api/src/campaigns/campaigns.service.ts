import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import { CampaignType } from '../common/enums/campaign-type.enum';
import { Campaign, CampaignDocument } from '../common/schemas';

@Injectable()
export class CampaignsService {
  constructor(
    @InjectModel(Campaign.name)
    private readonly campaignModel: Model<CampaignDocument>,
  ) {}

  findActiveCampaigns() {
    const now = new Date();
    return this.campaignModel
      .find({
        startTime: { $lte: now },
        endTime: { $gte: now },
        isActive: true,
      })
      .lean()
      .exec();
  }

  async attachCampaignPricing<
    T extends {
      price: number;
      salePrice?: number;
      _id: unknown;
      categoryIds?: unknown[];
    },
  >(product: T) {
    const productId = String(product._id);
    const categoryIds = (product.categoryIds ?? []).map(String);
    const campaigns = await this.findCampaignsForProduct({
      _id: productId,
      categoryIds,
    });
    const bestCampaign = this.resolveBestCampaign(product, campaigns);
    const finalPrice = bestCampaign
      ? this.applyDiscount(product.salePrice ?? product.price, bestCampaign)
      : (product.salePrice ?? product.price);

    return {
      ...product,
      pricing: {
        basePrice: product.price,
        salePrice: product.salePrice,
        finalPrice,
        campaign: bestCampaign,
      },
    };
  }

  private findCampaignsForProduct(product: {
    _id: string;
    categoryIds?: string[];
  }) {
    const now = new Date();
    const query: FilterQuery<CampaignDocument> = {
      startTime: { $lte: now },
      endTime: { $gte: now },
      isActive: true,
      $or: [
        { productIds: product._id },
        { categoryIds: { $in: product.categoryIds ?? [] } },
        { type: CampaignType.DAILY },
        { type: CampaignType.HOURLY },
      ],
    };
    return this.campaignModel.find(query).lean().exec();
  }

  private resolveBestCampaign(
    product: { price: number; salePrice?: number },
    campaigns: Campaign[],
  ) {
    if (!campaigns?.length) return null;
    const base = product.salePrice ?? product.price;
    return campaigns.reduce((best, current) => {
      const bestFinal = best ? this.applyDiscount(base, best) : base;
      const candidateFinal = this.applyDiscount(base, current);
      return candidateFinal < bestFinal ? current : best;
    }, campaigns[0]);
  }

  private applyDiscount(price: number, campaign: Campaign) {
    if (campaign.discountAmount) {
      return Math.max(price - campaign.discountAmount, 0);
    }
    if (campaign.discountPercent) {
      return Math.max(price - price * (campaign.discountPercent / 100), 0);
    }
    return price;
  }
}
