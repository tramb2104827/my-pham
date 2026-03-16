import { Body, Controller, Post } from '@nestjs/common';
import { PaymentIntentDto } from './dto/payment-intent.dto';
import { PaymentsService } from './payments.service';

@Controller({
  path: 'payments',
  version: '1',
})
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('sandbox')
  sandbox(@Body() payload: PaymentIntentDto) {
    return this.paymentsService.createSandboxIntent(payload);
  }
}
