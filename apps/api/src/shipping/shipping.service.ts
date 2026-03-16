import { HttpService } from '@nestjs/axios';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { QuoteRequestDto } from './dto/quote-request.dto';

const DEFAULT_WAREHOUSE = {
  latitude: 10.762622,
  longitude: 106.660172,
};

@Injectable()
export class ShippingService {
  private readonly logger = new Logger(ShippingService.name);

  constructor(
    private readonly http: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async quote(payload: QuoteRequestDto) {
    const distanceKm = await this.resolveDistanceKm(payload);
    return {
      distanceKm,
      fee: this.calculateFee(distanceKm),
      currency: 'VND',
    };
  }

  private async resolveDistanceKm(payload: QuoteRequestDto) {
    const mapToken = this.configService.get<string>('maps.token');
    if (!mapToken) {
      return 5;
    }

    try {
      const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${DEFAULT_WAREHOUSE.longitude},${DEFAULT_WAREHOUSE.latitude};${payload.longitude},${payload.latitude}`;
      const { data } = await firstValueFrom(
        this.http.get(url, {
          params: {
            access_token: mapToken,
            alternatives: false,
          },
        }),
      );
      const meters = data?.routes?.[0]?.distance;
      if (!meters) {
        return 5;
      }
      return meters / 1000;
    } catch (error) {
      this.logger.warn(`Failed to resolve distance: ${error.message}`);
      return 5;
    }
  }

  private calculateFee(distanceKm: number) {
    const baseFee = 15000;
    const incremental = Math.max(distanceKm - 3, 0) * 2500;
    return Math.round(baseFee + incremental);
  }
}
