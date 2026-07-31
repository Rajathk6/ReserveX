import logger from '../../../config/logger.js';
import { redis } from '../../../config/redis.js';

export class RedisService {
  private isAvailable() {
    return redis.isReady;
  }

  async get<T>(key: string) {
    if (!this.isAvailable()) return null;

    try {
      const value = await redis.get(key);
      if (!value) return null;

      return JSON.parse(value) as T;
    } catch (error) {
      logger.warn(error, 'Redis GET Failed.');
      return null;
    }
  }

  async set(key: string, value: unknown, ttl?: number) {
    if (!this.isAvailable()) return;

    try {
      const serialized = JSON.stringify(value);
      if (ttl) {
        await redis.set(key, serialized, {
          EX: ttl,
        });
        return;
      }

      await redis.set(key, serialized);
    } catch (error) {
      logger.warn(error, 'Redis SET Failed.');
    }
  }

  async del(key: string) {
    if (!this.isAvailable()) return;

    try {
      await redis.del(key);
    } catch (error) {
      logger.warn(error, 'Redis DEL failed.');
    }
  }

  async exists(key: string) {
    if (!this.isAvailable()) return;

    try {
      return (await redis.exists(key)) === 1;
    } catch (error) {
      logger.warn(error, 'Redis EXISTS failed.');
    }
  }

  async incr(key: string) {
    if (!this.isAvailable()) return 0;

    try {
      return await redis.incr(key);
    } catch (error) {
      logger.warn(error, 'Redis INCR Failed.');
      return 0;
    }
  }

  async expire(key: string, sec: number) {
    if (!this.isAvailable()) return;

    try {
      return await redis.expire(key, sec);
    } catch (error) {
      logger.warn(error, 'Redis EXPIRE Failed.');
      return 0;
    }
  }

  async flush() {
    if (!this.isAvailable()) return;

    try {
      await redis.flushDb();
    } catch (error) {
      logger.warn(error, 'Redis FLUSH Failed.');
    }
  }

  async deleteByPattern(pattern: string) {
    if (!this.isAvailable()) return;

    const keys: string[] = [];

    try {
      for await (const key of redis.scanIterator({
        MATCH: pattern,
      })) {
        keys.push(...key);
      }

      if (keys.length === 0) return;

      await redis.del(keys);
    } catch (error) {
      logger.warn(error, 'Redis SCAN Delete Failed.');
    }
  }
}

export const redisService = new RedisService();
