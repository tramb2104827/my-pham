import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../common/schemas';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async create(payload: CreateUserDto): Promise<User> {
    const createdUser = new this.userModel(payload);
    return createdUser.save();
  }

  findByEmail(email: string) {
    return this.userModel.findOne({ email }).exec();
  }

  findById(id: string) {
    return this.userModel.findById(id).lean().exec();
  }

  async updateProfile(userId: string, payload: UpdateUserDto) {
    const updated = await this.userModel
      .findByIdAndUpdate(userId, payload, { new: true })
      .lean()
      .exec();
    if (!updated) {
      throw new NotFoundException('User not found');
    }
    return updated;
  }

  toSafeUser(user: UserDocument | (User & { _id: string }) | null) {
    if (!user) return null;
    const payload =
      typeof (user as any).toJSON === 'function'
        ? (user as any).toJSON()
        : user;
    const { password: _pwd, ...safeUser } = payload as Record<string, unknown>;
    return safeUser;
  }
}
