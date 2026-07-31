import { Queue } from 'bullmq';

import { QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';
import { EMAIL_JOB_NAME } from './email.constants.js';

export const emailQueue = new Queue(QUEUE_NAME.EMAIL, { connection });

export class EmailProducer {
  async sendRegistrationEmail(userId: string) {
    await emailQueue.add(
      EMAIL_JOB_NAME.USER_REGISTRATION_EMAIL,
      { userId },
      {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
      },
    );
  }

  async sendBookingConfirmationEmail(bookingId: string) {
    await emailQueue.add(
      EMAIL_JOB_NAME.BOOKING_CONFIRMATION_EMAIL,
      { bookingId },
      {
        attempts: 5,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
      },
    );
  }
}
