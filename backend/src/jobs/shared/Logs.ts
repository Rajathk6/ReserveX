import { Worker } from 'bullmq';

import env from '../../config/env.js';
import logger from '../../config/logger.js';

export function backgroundJobsLogger(worker: Worker) {
  worker.on('failed', (job, err) => {
    logger.error({
      event: 'job.failed',
      queue: worker.name,
      jobId: job?.id,
      jobName: job?.name,
      attemptsMade: job?.attemptsMade,
      maxAttempts: job?.opts.attempts,
      error: err.message,
      stack: err.stack,
    });
  });

  if (env.NODE_ENV !== 'development') {
    return;
  }

  const startTimes = new Map<string, number>();

  worker.on('active', (job) => {
    startTimes.set(job.id!, Date.now());
    logger.debug({
      event: 'job.active',
      queue: worker.name,
      jobId: job.id,
      jobName: job.name,
      attempts: job.attemptsMade + 1,
      payload: job.data,
    });
  });

  worker.on('ready', () => {
    logger.info({
      event: 'worker.ready',
      queue: worker.name,
    });
  });

  worker.on('completed', (job) => {
    const started = startTimes.get(job.id!);

    if (started) {
      logger.debug({
        event: 'job.completed',
        duration: Date.now() - started,
      });

      startTimes.delete(job.id!);
    }

    logger.debug({
      event: 'job.completed',
      queue: worker.name,
      jobId: job.id,
      jobName: job.name,
    });
  });

  worker.on('error', (err) => {
    logger.error({
      event: 'worker.error',
      queue: worker.name,
      error: err,
    });
  });

  worker.on('closed', () => {
    logger.info({
      event: 'worker.closed',
      queue: worker.name,
    });
  });
}
