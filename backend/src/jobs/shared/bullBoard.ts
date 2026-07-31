import { createBullBoard } from '@bull-board/api';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';
import { ExpressAdapter } from '@bull-board/express';

import { emailQueue } from '../email/email.producer.js';
import { bookingExpirationQueue } from '../booking/booking.producer.js';
import { refreshTokenQueue } from '../refreshToken/refreshToken.producer.js';

const serverAdapter = new ExpressAdapter();

serverAdapter.setBasePath('/api/v1/admin/queues');

createBullBoard({
  queues: [
    new BullMQAdapter(emailQueue),
    new BullMQAdapter(bookingExpirationQueue),
    new BullMQAdapter(refreshTokenQueue),
  ],
  serverAdapter,
});

export { serverAdapter };
