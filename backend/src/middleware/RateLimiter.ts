import { NextFunction, Request, Response } from 'express';
import { redisService } from '../modules/core/services/redis.service.js';
import { TooManyRequestsError } from '../errors/appErrors.js';

interface RateLimitOptions {
  limit: number;
  windowSec: number;
}

export function rateLimiter(options: RateLimitOptions) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = `rate-limit:${req.ip}:${req.route.path}`;

    const exists = await redisService.exists(key);
    const count = await redisService.incr(key);
    if (!exists) {
      await redisService.expire(key, options.windowSec);
    }

    if (count > options.limit) {
      throw new TooManyRequestsError('Too Many Requests, Rate Limit Exceeded');
    }

    next();
  };
}
