import { BookingStatus, Prisma } from '@prisma/client';
import { prisma } from '../../../config/database.js';
import { BookingIdParamDTO } from '../types/booking.type.js';

export class BookingRepository {
  async create(data: Prisma.bookingCreateInput, db: Prisma.TransactionClient) {
    return db.booking.create({
      data,
    });
  }

  async findById(bookingId: string, db: Prisma.TransactionClient = prisma) {
    return db.booking.findUnique({
      where: {
        id: bookingId,
      },
      select: {
        status: true,
        expiresAt: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
        seat: {
          select: {
            id: true,
            label: true,
          },
        },
        event: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });
  }

  async findByUser(userId: string, db: Prisma.TransactionClient = prisma) {
    return db.booking.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findActiveBookingForSeat(
    eventId: string,
    seatId: string,
    db: Prisma.TransactionClient = prisma,
  ) {
    return db.booking.findFirst({
      where: {
        eventId,
        seatId,
        OR: [
          {
            status: BookingStatus.CONFIRMED,
          },
          {
            status: BookingStatus.RESERVED,
            expiresAt: {
              gt: new Date(),
            },
          },
        ],
      },
    });
  }

  async cancel(
    bookingId: string,
    data: Prisma.bookingUpdateInput,
    db: Prisma.TransactionClient = prisma,
  ) {
    return db.booking.update({
      where: {
        id: bookingId,
      },
      data,
    });
  }

  async expireReservations(data: BookingIdParamDTO, db: Prisma.TransactionClient = prisma) {
    return db.booking.update({
      where: {
        id: data.bookingId,
        status: BookingStatus.RESERVED,
        expiresAt: {
          lte: new Date(),
        },
      },
      data: {
        status: BookingStatus.EXPIRED,
      },
    });
  }

  async update(
    bookingId: string,
    data: Prisma.bookingUpdateInput,
    db: Prisma.TransactionClient = prisma,
  ) {
    return db.booking.update({
      where: {
        id: bookingId,
      },
      data,
    });
  }
}
