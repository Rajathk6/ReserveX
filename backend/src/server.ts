import app from './app.js';
import { prisma } from './config/database.js';
import env from './config/env.js';
import logger from './config/logger.js';
import { bookingExpiryJob } from './jobs/bookingExpiry.job.js';

const PORT = env.PORT;

await prisma.$connect();

app.listen(PORT, () => {
  bookingExpiryJob();
  logger.info(`server is running on port http://localhost:${PORT}`);

  process.on('SIGINT', async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
});
