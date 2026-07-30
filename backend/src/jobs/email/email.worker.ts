import { Worker } from 'bullmq';
import { EmailProcessor } from './email.processor.js';
import { QUEUE_NAME } from '../shared/queue.constants.js';
import { connection } from '../shared/bullmq.js';

const emailProcessor = new EmailProcessor();

export const registrationEmailWorker = new Worker(
  QUEUE_NAME.EMAIL,
  async (job) => {
    await emailProcessor.sendRegistrationEmail(job.data.userId);
  },
  { connection },
);

export const bookingConfirmationEmailWorker = new Worker(
  QUEUE_NAME.EMAIL,
  async (job) => {
    await emailProcessor.sendBookingConfirmationEmail(job.data.bookingId);
    console.log('worker check');
  },
  { connection },
);
