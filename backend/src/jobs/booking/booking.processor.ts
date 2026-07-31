import { BookingStatus } from '@prisma/client';
import { BookingRepository } from '../../modules/booking/repositories/booking.repository.js';
import logger from '../../config/logger.js';

export class BookingProcessor {
  constructor(private readonly bookingRepository = new BookingRepository()) {}

  async expireBooking(bookingId: string) {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      return;
    }
    if (booking.status !== BookingStatus.RESERVED) {
      return;
    }

    try {
      await this.bookingRepository.expireReservations({ bookingId });
    } catch (error) {
      logger.error(error);
      throw error;
    }
  }
}
