import { IsNumber, IsOptional, IsString } from 'class-validator';

export class QuoteRequestDto {
  @IsNumber()
  latitude: number;

  @IsNumber()
  longitude: number;

  @IsOptional()
  @IsString()
  addressId?: string;
}
