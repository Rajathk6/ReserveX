import { Worker } from 'bullmq';

import { connection } from '../shared/bullmq.js';
import { QUEUE_NAME } from '../shared/queue.constants.js';
import { BookingProcessor } from './booking.processor.js';
import { backgroundJobsLogger } from '../shared/Logs.js';

const bookingProcessor = new BookingProcessor();

export const bookingWorker = new Worker(
  QUEUE_NAME.BOOKING_EXPIRATION,
  async (job) => {
    await bookingProcessor.expireBooking(job.data.bookingId);
  },
  {
    connection,
  },
);

backgroundJobsLogger(bookingWorker);
