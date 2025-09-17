import { Controller, Get } from '@nestjs/common';
import { RedisService } from './redis/redis.service';

@Controller()
export class AppController {
  constructor(private readonly redisService: RedisService) {}

  @Get('set-cache')
  async setCache() {
    await this.redisService.set('myKey', 'Hello from Redis!', 60); // 60 sec TTL
    return { message: 'Cache set successfully' };
  }

  @Get('get-cache')
  async getCache() {
    const value = await this.redisService.get('myKey');
    return { value };
  }
}
