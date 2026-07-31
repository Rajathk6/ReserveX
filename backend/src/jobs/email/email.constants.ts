export const EMAIL_JOB_NAME = {
  USER_REGISTRATION_EMAIL: 'user-registration-email',
  BOOKING_CONFIRMATION_EMAIL: 'booking-confirmation-email',
} as const;

export type EmailJobName = (typeof EMAIL_JOB_NAME)[keyof typeof EMAIL_JOB_NAME];
