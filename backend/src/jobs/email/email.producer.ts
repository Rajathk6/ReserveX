import { Queue } from 'bullmq';
import { JOB_NAME, QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';

export const emailQueue = new Queue(QUEUE_NAME.EMAIL, { connection });

export class EmailProducer {
  async sendRegistrationEmail(userId: string) {
    await emailQueue.add(JOB_NAME.USER_VERIFICATION_EMAIL, { userId });
  }

  async sendBookingConfirmationEmail(bookingId: string) {
    await emailQueue.add(JOB_NAME.BOOKING_CONFIRMATION_EMAIL, { bookingId });
    console.log('producer check');
  }
}
