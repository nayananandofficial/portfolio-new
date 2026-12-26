import 'server-only';
import { message, services, type Field } from '@/app/services/catalogue';

// Imported only by the server page and POST handler. The template owns the recipient.
const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const privateKey = process.env.EMAILJS_PRIVATE_KEY;

// Fail closed on previews and builds without Vercel environment metadata.
const canDeliver = process.env.VERCEL_ENV === 'production' ||
  (!process.env.VERCEL_ENV && process.env.NODE_ENV === 'development');

export const deliveryEnabled = Boolean(
  canDeliver && process.env.EMAILJS_ENQUIRIES_ENABLED === 'true' && serviceId && template && key && privateKey
);

// Provider messages can echo submitted values. Only log fixed categories.
function rejectionReason(status: number, body: string) {
  if (status === 200) return 'unexpected_acknowledgement';
  if (status === 429) return 'rate_limited';
  if (status >= 500) return 'provider_error';
  if (/non-browser|server.side|browser.only/i.test(body)) return 'server_access';
  if (/private.key|access.?token/i.test(body)) return 'private_key';
  if (/public.key|user.?id/i.test(body)) return 'public_key';
  if (/origin|whitelist|allowlist/i.test(body)) return 'origin_policy';
  if (/captcha/i.test(body)) return 'captcha';
  if (/template/i.test(body)) return 'template';
  if (/service/i.test(body)) return 'service';
  if (status === 401 || status === 403) return 'access_denied';
  return 'request_rejected';
}

export async function deliverEnquiry(data: Record<Field, string>) {
  if (!deliveryEnabled) return false;
  const service = services.find(item => item.id === data.service);
  if (!service) return false;
  const time = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata',
  }).format(new Date());
  const request = data.intent === 'call' ? 'Discovery call request' : 'Project quote request';
  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: template,
      user_id: key,
      accessToken: privateKey,
      template_params: {
        name: data.name,
        email: data.email,
        service: service.name,
        time: `${time} IST`,
        message: `${request}\n\n${message(data)}`,
      },
    }),
    signal: AbortSignal.timeout(10000),
  });
  const body = (await response.text()).trim();
  if (response.status === 200 && body === 'OK') return true;
  console.warn('[enquiries] EmailJS response', response.status, rejectionReason(response.status, body));
  return false;
}
