import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { PaymentMethod } from '../../common/enums/payment-method.enum';

export class PaymentIntentDto {
  @IsEnum(PaymentMethod)
  method: PaymentMethod;

  @IsNumber()
  @Min(1)
  amount: number;

  @IsString()
  currency: string;

  @IsOptional()
  @IsString()
  orderId?: string;
}
