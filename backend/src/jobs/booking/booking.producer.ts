import { Queue } from 'bullmq';

import { JOB_NAME, QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';
import { BookingExpirationJob } from './booking.type.js';

export const bookingExpirationQueue = new Queue<BookingExpirationJob>(
  QUEUE_NAME.BOOKING_EXPIRATION,
  {
    connection,
  },
);

export class BookingProducer {
  async scheduleBookingExpiration(bookingId: string, delay: number) {
    await bookingExpirationQueue.add(
      JOB_NAME.BOOKING_EXPIRATION,
      {
        bookingId,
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
