import { Queue } from 'bullmq';

import { RefreshTokenCleanupJob } from './refreshtoken.type.js';
import { JOB_NAME, QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';

export const refreshTokenQueue = new Queue<RefreshTokenCleanupJob>(
  QUEUE_NAME.REFRESH_TOKEN_CLEANUP,
  { connection },
);

export class RefreshTokenCleanupProducer {
  async scheduleRefreshTokenCleanup(refreshTokenHash: string, delay: number) {
    await refreshTokenQueue.add(
      JOB_NAME.REFRESH_TOKEN_CLEANUP,
      {
        refreshTokenHash,
      },
      {
        delay,
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 5000,
        },
        removeOnComplete: true,
      },
    );
  }
}
