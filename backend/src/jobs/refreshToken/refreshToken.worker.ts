import { Worker } from 'bullmq';

import { QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';
import { RefreshTokenCleanupProcessor } from './refreshToken.processor.js';
import { backgroundJobsLogger } from '../shared/Logs.js';

const refreshTokenCleanupProcessor = new RefreshTokenCleanupProcessor();

export const refreshTokenCleanupWorker = new Worker(
  QUEUE_NAME.REFRESH_TOKEN_CLEANUP,
  async (job) => {
    await refreshTokenCleanupProcessor.TokenCleanup(job.data.refreshTokenHash);
  },
  { connection },
);

backgroundJobsLogger(refreshTokenCleanupWorker);
