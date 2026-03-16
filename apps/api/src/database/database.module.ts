import { Logger, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

const logger = new Logger('DatabaseModule');

@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const uri = configService.get<string>('database.uri');
        if (!uri) {
          logger.error('❌ MONGO_URI is not configured');
          throw new Error('MONGO_URI is required');
        }
        logger.log(`📦 Connecting to MongoDB...`);
        return {
          uri,
          dbName: 'mypham',
          retryWrites: true,
          w: 'majority',
        };
      },
    }),
  ],
})
export class DatabaseModule {
  constructor() {
    logger.log('✅ Database module initialized');
  }
}
