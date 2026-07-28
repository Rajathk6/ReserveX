import { Worker } from 'bullmq';

import { connection } from '../shared/bullmq.js';
import { QUEUE_NAME } from '../shared/queue.constants.js';

export const bookingWorker = new Worker(QUEUE_NAME.BOOKING_EXPIRATION, async () => {}, {
  connection,
});
