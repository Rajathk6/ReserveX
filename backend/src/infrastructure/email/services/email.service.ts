import env from '../../../config/env.js';
import { resend } from '../../../config/resend.js';
import { SendEmailOptions } from '../types/emailReceipt.js';

export class EmailService {
  async send(options: SendEmailOptions) {
    const { data, error } = await resend.emails.send({
      from: env.EMAIL_FROM,
      to: options.to,
      subject: options.subject,
      html: options.html,
    });
    if (error) {
      throw new Error(`Resend (${error.statusCode}): ${error.message}`);
    }

    return data;
  }
}
