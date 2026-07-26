import { createClient } from 'redis';
import env from './env.js';
import logger from './logger.js';

export const redis = createClient({
  socket: {
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
  },
  password: env.REDIS_PASSWORD,
});

redis.on('ready', () => {
  logger.info('Redis ready');
});

redis.on('reconnecting', () => {
  logger.warn('Redis reconnecting');
});

redis.on('end', () => {
  logger.warn('Redis disconnected');
});

redis.on('error', (err) => {
  logger.error(err);
});

redis.connect().catch((err) => {
  logger.warn(err);
});

export const redisConfig = {
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
};
