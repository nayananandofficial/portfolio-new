import { NextRequest } from 'next/server';
import { deliverEnquiry, deliveryEnabled } from '@/lib/enquiryDelivery';
import { validate } from '@/app/services/catalogue';

// Best effort per server instance. Use a shared edge limit before public rollout.
const requests = new Map<string, { count: number; until: number }>();
const maxBytes = 20000;

function limited(ip: string) {
  const now = Date.now();
  const entry = requests.get(ip);
  if (entry && entry.until > now) return ++entry.count > 5;
  if (requests.size >= 2000) {
    for (const [key, value] of requests) if (value.until <= now) requests.delete(key);
    if (requests.size >= 2000) return true;
  }
  requests.set(ip, { count: 1, until: now + 60000 });
  return false;
}

export async function POST(req: NextRequest) {
  const reject = (status: number) => Response.json({ accepted: false }, { status });
  if (req.headers.get('sec-fetch-site') === 'cross-site') return reject(403);
  if (req.headers.get('content-type')?.split(';')[0] !== 'application/json') return reject(415);
  if (Number(req.headers.get('content-length')) > maxBytes) return reject(413);
  const ip = process.env.VERCEL === '1' && req.headers.get('x-vercel-forwarded-for');
  if (limited(ip || 'local')) return reject(429);

  // Content-Length can be absent. Bound the stream before buffering or parsing it.
  const reader = req.body?.getReader();
  if (!reader) return reject(400);
  let input;
  try {
    const decoder = new TextDecoder('utf-8', { fatal: true });
    let bytes = 0;
    let raw = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return reject(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    input = JSON.parse(raw + decoder.decode());
  } catch { return reject(400); }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return reject(400);
  const { data, errors } = validate(input);
  if (errors.companyFax || errors.intent) return reject(400);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  if (!deliveryEnabled) return reject(503);
  try {
    if (!(await deliverEnquiry(data))) return reject(502);
    return Response.json({ accepted: true });
  } catch (error) {
    // Never log the exception or its message, which may contain request details.
    const cause = error instanceof Error ? error.cause : undefined;
    const code = cause && typeof cause === 'object' && 'code' in cause ? cause.code : null;
    const networkCodes = ['ENOTFOUND', 'EAI_AGAIN', 'ECONNRESET', 'ECONNREFUSED', 'ETIMEDOUT',
      'UND_ERR_CONNECT_TIMEOUT', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'CERT_HAS_EXPIRED'];
    const reason = error instanceof Error && error.name === 'TimeoutError' ? 'timeout'
      : typeof code === 'string' && networkCodes.includes(code) ? code : 'delivery_exception';
    console.warn('[enquiries] Delivery failed', reason);
    return reject(502);
  }
}
