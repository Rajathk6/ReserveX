import { Queue } from 'bullmq';
import { EMAIL_JOB_NAME, QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';

export const emailQueue = new Queue(QUEUE_NAME.EMAIL, { connection });

export class EmailProducer {
  async sendRegistrationEmail(userId: string) {
    await emailQueue.add(EMAIL_JOB_NAME.USER_REGISTRATION_EMAIL, { userId });
  }

  async sendBookingConfirmationEmail(bookingId: string) {
    await emailQueue.add(EMAIL_JOB_NAME.BOOKING_CONFIRMATION_EMAIL, { bookingId });
  }
}
