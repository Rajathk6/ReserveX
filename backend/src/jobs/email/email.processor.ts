import logger from '../../config/logger.js';
import { AppError } from '../../errors/appErrors.js';
import { EmailService } from '../../infrastructure/email/services/email.service.js';
import { bookingConfirmationTemplate } from '../../infrastructure/email/templates/bookingConfirmation.js';
import { registrationTemplate } from '../../infrastructure/email/templates/registration.template.js';
import { BookingRepository } from '../../modules/booking/repositories/booking.repository.js';
import { UserRepository } from '../../modules/user/repository/user.respository.js';

export class EmailProcessor {
  constructor(
    private readonly userRepository = new UserRepository(),
    private readonly emailService = new EmailService(),
    private readonly bookingRepository = new BookingRepository(),
  ) {}

  async sendRegistrationEmail(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new AppError(404, 'User Not Found');
    }

    const html = registrationTemplate({
      name: user.fullName,
    });

    const options = {
      to: user.email,
      subject: 'Welcome to ReserveX',
      html,
    };

    try {
      await this.emailService.send(options);
    } catch (error) {
      logger.error(error);
      throw error;
    }
  }

  async sendBookingConfirmationEmail(bookingId: string) {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking || booking.status !== 'CONFIRMED') {
      return;
    }

    const html = bookingConfirmationTemplate({
      name: booking.user.fullName,
      event: booking.event.title,
      seat: booking.seat.label,
      date: booking.createdAt,
    });

    const options = {
      to: booking.user.email,
      subject: 'Booking Confirmation',
      html,
    };
    console.log('processor check');
    try {
      await this.emailService.send(options);
    } catch (error) {
      logger.error(error);
      throw error;
    }
    console.log('email sent');
  }
}
