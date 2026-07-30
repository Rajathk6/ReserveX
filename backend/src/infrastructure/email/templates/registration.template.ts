export type RegistrationTemplateData = {
  name: string;
};

export function registrationTemplate(user: RegistrationTemplateData) {
  return `
    <p>Hello ${user.name},</p>
    <p>Registration Successful</p>
    <p>Thank you for registering with us.</p>
    <p>You can now log in to your account.</p>
    `;
}
