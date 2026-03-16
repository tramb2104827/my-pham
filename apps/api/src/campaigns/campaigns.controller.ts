import { Controller, Get } from '@nestjs/common';
import { CampaignsService } from './campaigns.service';

@Controller({
  path: 'campaigns',
  version: '1',
})
export class CampaignsController {
  constructor(private readonly campaignsService: CampaignsService) {}

  @Get('active')
  findActive() {
    return this.campaignsService.findActiveCampaigns();
  }
}
