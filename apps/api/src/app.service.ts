import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  status() {
    return {
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      service: 'cosmetics-api',
    };
  }
}
