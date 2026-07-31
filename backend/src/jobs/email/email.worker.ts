import { Worker } from 'bullmq';

import { EmailProcessor } from './email.processor.js';
import { QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';
import { backgroundJobsLogger } from '../shared/Logs.js';
import { EMAIL_JOB_NAME, EmailJobName } from './email.constants.js';

const emailProcessor = new EmailProcessor();

const handlers = {
  [EMAIL_JOB_NAME.USER_REGISTRATION_EMAIL]: ({ userId }: { userId: string }) =>
    emailProcessor.sendRegistrationEmail(userId),

  [EMAIL_JOB_NAME.BOOKING_CONFIRMATION_EMAIL]: ({ bookingId }: { bookingId: string }) =>
    emailProcessor.sendBookingConfirmationEmail(bookingId),
};

export const emailWorker = new Worker(
  QUEUE_NAME.EMAIL,

  async (job) => {
    const handler = handlers[job.name as EmailJobName];
    if (!handler) {
      throw new Error(`Unknown job: ${job.name}`);
    }

    await handler(job.data);
  },
  { connection },
);

backgroundJobsLogger(emailWorker);
