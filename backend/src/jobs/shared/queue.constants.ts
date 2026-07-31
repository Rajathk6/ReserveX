export const QUEUE_NAME = {
  BOOKING_EXPIRATION: 'booking-expiration',
  EMAIL: 'email',
  REFRESH_TOKEN_CLEANUP: 'refresh-token-cleanup',
} as const;

export const JOB_NAME = {
  BOOKING_EXPIRATION: 'expire-booking',
  REFRESH_TOKEN_CLEANUP: 'refresh-token-cleanup',
} as const;
