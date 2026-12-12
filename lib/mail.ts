import { Resend } from 'resend';
import type { EnquiryData } from './validation/enquiry';
import { site } from './site';

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

export async function sendEnquiryEmail(data: EnquiryData, pageUrl: string) {
  const to = process.env.ENQUIRY_TO_EMAIL || 'hello@laurainfinance.com.au';
  const from = process.env.ENQUIRY_FROM_EMAIL || 'noreply@laurainfinance.com.au';

  const timestamp = new Date().toLocaleString('en-AU', {
    timeZone: 'Australia/Perth',
    dateStyle: 'long',
    timeStyle: 'short',
  });

  const subject = `New enquiry: ${data.helpWith} – ${data.firstName} ${data.lastName}`.trim();

  const textBody = [
    `New enquiry from ${site.name}`,
    '',
    `Name: ${data.firstName} ${data.lastName}`.trim(),
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Looking for help with: ${data.helpWith}`,
    `Best way to reach: ${data.contactMethod}`,
    data.message ? `\nMessage:\n${data.message}` : '',
    '',
    `Submitted: ${timestamp} (Perth time)`,
    `Page: ${pageUrl}`,
  ]
    .filter(Boolean)
    .join('\n');

  const htmlBody = `
    <h2>New enquiry from ${site.name}</h2>
    <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif">
      <tr><td style="border-bottom:1px solid #eee;font-weight:600">Name</td><td style="border-bottom:1px solid #eee">${data.firstName} ${data.lastName}</td></tr>
      <tr><td style="border-bottom:1px solid #eee;font-weight:600">Email</td><td style="border-bottom:1px solid #eee"><a href="mailto:${data.email}">${data.email}</a></td></tr>
      <tr><td style="border-bottom:1px solid #eee;font-weight:600">Phone</td><td style="border-bottom:1px solid #eee"><a href="tel:${data.phone}">${data.phone}</a></td></tr>
      <tr><td style="border-bottom:1px solid #eee;font-weight:600">Help with</td><td style="border-bottom:1px solid #eee">${data.helpWith}</td></tr>
      <tr><td style="border-bottom:1px solid #eee;font-weight:600">Contact via</td><td style="border-bottom:1px solid #eee">${data.contactMethod}</td></tr>
      ${data.message ? `<tr><td style="border-bottom:1px solid #eee;font-weight:600;vertical-align:top">Message</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${data.message}</td></tr>` : ''}
    </table>
    <p style="color:#888;font-size:13px;margin-top:24px">${timestamp} (Perth time) &middot; ${pageUrl}</p>
  `;

  await getResend().emails.send({
    from,
    to,
    replyTo: data.email,
    subject,
    text: textBody,
    html: htmlBody,
  });
}
