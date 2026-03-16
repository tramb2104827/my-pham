import { Body, Controller, Post } from '@nestjs/common';
import { QuoteRequestDto } from './dto/quote-request.dto';
import { ShippingService } from './shipping.service';

@Controller({
  path: 'shipping',
  version: '1',
})
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Post('quote')
  quote(@Body() payload: QuoteRequestDto) {
    return this.shippingService.quote(payload);
  }
}
