import { BookingStatus } from '@prisma/client';
import { AppError } from '../../errors/appErrors.js';
import { BookingRepository } from '../../modules/booking/repositories/booking.repository.js';

export class BookingProcessor {
  constructor(private readonly bookingRepository = new BookingRepository()) {}
  async expireBooking(bookingId: string) {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      throw new AppError(404, 'Booking not found');
    }
    if (booking.status !== BookingStatus.RESERVED) {
      return;
    }

    await this.bookingRepository.expireReservations({ bookingId });
  }
}
