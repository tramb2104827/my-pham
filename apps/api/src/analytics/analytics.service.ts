import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Campaign,
  CampaignDocument,
  Order,
  OrderDocument,
} from '../common/schemas';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<OrderDocument>,
    @InjectModel(Campaign.name)
    private readonly campaignModel: Model<CampaignDocument>,
  ) {}

  async overview() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const startOfMonth = new Date(startOfDay);
    startOfMonth.setDate(1);

    const [dailyRevenue] = await this.orderModel
      .aggregate([
        {
          $match: {
            createdAt: { $gte: startOfDay },
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: '$total' },
            orders: { $sum: 1 },
          },
        },
      ])
      .exec();

    const [monthlyRevenue] = await this.orderModel
      .aggregate([
        {
          $match: {
            createdAt: { $gte: startOfMonth },
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: '$total' },
          },
        },
      ])
      .exec();

    const topCampaign = await this.campaignModel
      .findOne()
      .sort({ discountPercent: -1 })
      .lean()
      .exec();

    return {
      dailyRevenue: dailyRevenue?.revenue ?? 0,
      dailyOrders: dailyRevenue?.orders ?? 0,
      monthlyRevenue: monthlyRevenue?.revenue ?? 0,
      bestCampaign: topCampaign,
    };
  }
}
