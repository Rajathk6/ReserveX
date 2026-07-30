export interface BookingConfirmationTemplateData {
  name: string;
  event: string;
  seat: string;
  date: Date;
}

export function bookingConfirmationTemplate(booking: BookingConfirmationTemplateData) {
  return `
      <p>Hello ${booking.name},</p>
    <p>Thank you for your booking!</p>
    <p>Booking details:</p>
    <ul>
      <li>Event: ${booking.event}</li>
      <li>Seat: ${booking.seat}</li>
      <li>Date: ${booking.date.toLocaleDateString()}</li>
    </ul>
    <p>Best regards,<br>ReserveX</p>
    `;
}
