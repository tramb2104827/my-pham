import { ValidationPipe, VersioningType, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';

const logger = new Logger('Bootstrap');

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule, {
      logger: ['error', 'warn', 'log', 'debug', 'verbose'],
    });

    app.enableCors({
      origin: process.env.CORS_ORIGINS?.split(',') ?? ['http://localhost:3000'],
      credentials: true,
    });
    app.use(helmet());
    app.setGlobalPrefix('api');
    app.enableVersioning({
      type: VersioningType.URI,
      defaultVersion: '1',
    });
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidUnknownValues: false,
      }),
    );
    app.useGlobalFilters(new AllExceptionsFilter());

    const configService = app.get(ConfigService);
    const port = configService.get<number>('app.port') ?? configService.get<number>('PORT') ?? 4000;
    
    await app.listen(port);
    logger.log(`🚀 API server is running on: http://localhost:${port}/api`);
    logger.log(`📚 API docs available at: http://localhost:${port}/api/v1`);
    
    // Log environment info
    logger.log(`Environment: ${process.env.NODE_ENV ?? 'development'}`);
    logger.log(`MongoDB URI: ${process.env.MONGO_URI ? '✅ Configured' : '❌ Missing'}`);
    logger.log(`JWT Secret: ${process.env.JWT_SECRET ? '✅ Configured' : '❌ Missing'}`);
  } catch (error) {
    logger.error('❌ Failed to start API server', error);
    if (error instanceof Error) {
      logger.error(`Error message: ${error.message}`);
      logger.error(`Stack trace: ${error.stack}`);
    }
    process.exit(1);
  }
}

bootstrap().catch((error) => {
  logger.error('Unhandled bootstrap error', error);
  process.exit(1);
});
