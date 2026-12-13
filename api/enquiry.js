// Vercel serverless function: validates an enquiry and emails it through Resend.
// Required env vars: RESEND_API_KEY, ENQUIRY_TO_EMAIL. Optional: ENQUIRY_FROM_EMAIL.
import { validate } from '../src/shared/validate.js';

const hits = new Map(); // best-effort rate limit, per warm instance
const LIMIT = 5, WINDOW = 10 * 60 * 1000;

export default async function handler(req, res) {
  const reply = (code, body) => res.status(code).json(body);
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return reply(405, { ok: false, error: 'Method not allowed.' }); }
  if (!String(req.headers['content-type']).includes('application/json')) return reply(415, { ok: false, error: 'Send JSON.' });

  const origin = req.headers.origin;
  if (origin) {
    let host; try { host = new URL(origin).host; } catch { host = null; }
    if (host !== req.headers.host) return reply(403, { ok: false, error: 'Request blocked.' });
  }

  let body;
  try { body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch { body = null; }
  if (!body || typeof body !== 'object') return reply(400, { ok: false, error: 'Invalid request.' });
  if (body.website) return reply(200, { ok: true }); // honeypot: silently drop bots

  const errors = validate(body);
  if (Object.keys(errors).length) return reply(422, { ok: false, error: Object.values(errors)[0] });

  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return reply(429, { ok: false, error: 'Too many attempts. Wait a few minutes.' });
  hits.set(ip, [...recent, now]);

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL) return reply(503, { ok: false, error: 'Email delivery is not set up yet.' });

  const clean = (v) => String(v || '').replace(/[\r\n]+/g, ' ').trim();
  const text = [
    `Name: ${clean(body.name)}`, `Email: ${clean(body.email)}`, `Project type: ${body.projectType}`,
    `Budget: ${body.budget}`, `Preferred contact: ${body.contactMethod}`, `Phone: ${clean(body.phone) || '-'}`,
    '', String(body.description).trim(),
  ].join('\n');

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: ENQUIRY_FROM_EMAIL || 'Nublix Tech website <onboarding@resend.dev>',
        to: [ENQUIRY_TO_EMAIL], reply_to: clean(body.email),
        subject: `Project enquiry: ${body.projectType} (${clean(body.name)})`, text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) { console.error('Resend error', r.status); return reply(502, { ok: false, error: 'The email service rejected the message.' }); }
  } catch (err) {
    console.error('Resend request failed', err.message);
    return reply(502, { ok: false, error: 'The email service did not respond.' });
  }
  return reply(200, { ok: true });
}
