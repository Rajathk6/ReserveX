export const QUEUE_NAME = {
  BOOKING_EXPIRATION: 'booking-expiration',
  EMAIL: 'email',
  REFRESH_TOKEN_CLEANUP: 'refresh-token-cleanup',
} as const;

export const JOB_NAME = {
  BOOKING_EXPIRATION: 'expire-booking',
  REFRESH_TOKEN_CLEANUP: 'refresh-token-cleanup',
  USER_VERIFICATION_EMAIL: 'user-verification-email',
  BOOKING_CONFIRMATION_EMAIL: 'booking-confirmation-email',
} as const;
