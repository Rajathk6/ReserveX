import logger from '../config/logger.js';
import './booking/booking.worker.js';
import './refreshToken/refreshToken.worker.js';

logger.info('Workers started');
