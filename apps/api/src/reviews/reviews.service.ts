import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Order,
  OrderDocument,
  Review,
  ReviewDocument,
} from '../common/schemas';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Review.name)
    private readonly reviewModel: Model<ReviewDocument>,
    @InjectModel(Order.name)
    private readonly orderModel: Model<OrderDocument>,
  ) {}

  async create(userId: string, payload: CreateReviewDto) {
    const order = await this.orderModel
      .findOne({
        _id: new Types.ObjectId(payload.orderId),
        userId,
        'items.productId': new Types.ObjectId(payload.productId),
      })
      .lean()
      .exec();

    if (!order) {
      throw new ForbiddenException('You must purchase before reviewing');
    }

    return this.reviewModel.create({
      ...payload,
      userId,
    });
  }

  findByProduct(productId: string) {
    return this.reviewModel
      .find({ productId })
      .sort({ createdAt: -1 })
      .lean()
      .exec();
  }
}
