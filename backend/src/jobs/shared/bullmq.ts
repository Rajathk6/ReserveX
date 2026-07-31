import { JobsOptions } from 'bullmq';

import { redisConfig } from '../../config/redis.js';

export const connection = redisConfig;

export const defaultJobOptions: JobsOptions = {
  removeOnComplete: 100,
  removeOnFail: 500,
};
