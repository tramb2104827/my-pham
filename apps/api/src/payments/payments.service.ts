import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { firstValueFrom } from 'rxjs';
import { PaymentIntentDto } from './dto/payment-intent.dto';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly http: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async createSandboxIntent(payload: PaymentIntentDto) {
    const sandboxUrl =
      this.configService.get<string>('payments.sandboxUrl') ??
      'https://test-payment.example.com';
    const requestId = randomUUID();

    try {
      const { data } = await firstValueFrom(
        this.http.post(
          sandboxUrl,
          {
            ...payload,
            requestId,
          },
          {
            timeout: 5000,
          },
        ),
      );
      return data;
    } catch {
      return {
        requestId,
        status: 'queued',
        redirectUrl: `${sandboxUrl}/mock-checkout?requestId=${requestId}`,
      };
    }
  }
}
