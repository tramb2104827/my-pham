import { Body, Controller, Get, Put, UseGuards, Version } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';

@Controller({
  path: 'users',
  version: '1',
})
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  @Version('1')
  async getProfile(@CurrentUser() user: any) {
    return this.usersService.toSafeUser(user);
  }

  @UseGuards(JwtAuthGuard)
  @Put('me')
  async updateProfile(
    @CurrentUser() user: any,
    @Body() payload: UpdateUserDto,
  ) {
    const updated = await this.usersService.updateProfile(user._id, payload);
    return this.usersService.toSafeUser(updated as any);
  }
}
