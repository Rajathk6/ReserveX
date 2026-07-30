export const QUEUE_NAME = {
  BOOKING_EXPIRATION: 'booking-expiration',
  EMAIL: 'email',
  REFRESH_TOKEN_CLEANUP: 'refresh-token-cleanup',
} as const;

export const JOB_NAME = {
  BOOKING_EXPIRATION: 'expire-booking',
  REFRESH_TOKEN_CLEANUP: 'refresh-token-cleanup',
} as const;

export const EMAIL_JOB_NAME = {
  USER_REGISTRATION_EMAIL: 'user-registration-email',
  BOOKING_CONFIRMATION_EMAIL: 'booking-confirmation-email',
} as const;

export type EmailJobName = (typeof EMAIL_JOB_NAME)[keyof typeof EMAIL_JOB_NAME];
