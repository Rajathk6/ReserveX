import { Queue } from 'bullmq';

import { QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';

export const bookingProducer = new Queue(QUEUE_NAME.BOOKING_EXPIRATION, {
  connection,
});
