import { NextFunction, Request, Response } from 'express';
import { redisService } from '../infrastructure/redis/services/redis.service.js';
import { TooManyRequestsError } from '../errors/appErrors.js';
import logger from '../config/logger.js';

interface RateLimitOptions {
  limit: number;
  windowSec: number;
}

export function rateLimiter(options: RateLimitOptions) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = `rate-limit:${req.ip}:${req.route.path}`;

    const count = await redisService.incr(key);

    if (count === 1) {
      await redisService.expire(key, options.windowSec);
    }
    logger.info({ count });

    if (count > options.limit) {
      logger.warn('Rate limit exceeded');
      throw new TooManyRequestsError('Rate limit exceeded.');
    }
    next();
  };
}
