import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(payload: RegisterDto) {
    const existing = await this.usersService.findByEmail(payload.email);
    if (existing) {
      throw new BadRequestException('Email is already registered');
    }

    const password = await bcrypt.hash(payload.password, 10);
    const user = await this.usersService.create({ ...payload, password });
    return this.buildAuthResponse(user);
  }

  async login(payload: LoginDto) {
    const user = await this.usersService.findByEmail(payload.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const isValid = await bcrypt.compare(payload.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.buildAuthResponse(user);
  }

  private buildAuthResponse(user: any) {
    const safeUser = this.usersService.toSafeUser(user);
    const tokens = this.generateTokens(user);
    return {
      user: safeUser,
      ...tokens,
    };
  }

  private generateTokens(user: any) {
    const payload = {
      sub: String(user._id),
      email: String(user.email),
      role: String(user.role),
    };
    const accessTtl =
      this.configService.get<string>('auth.accessTokenTtl') ?? '15m';
    const refreshTtl =
      this.configService.get<string>('auth.refreshTokenTtl') ?? '7d';

    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.get<string>('auth.accessSecret') ?? 'secret',
      expiresIn: accessTtl as `${number}${'s' | 'm' | 'h' | 'd'}`,
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret:
        this.configService.get<string>('auth.refreshSecret') ??
        'refresh-secret',
      expiresIn: refreshTtl as `${number}${'s' | 'm' | 'h' | 'd'}`,
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: accessTtl,
    };
  }
}
