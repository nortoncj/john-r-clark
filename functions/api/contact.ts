/**
 * Cloudflare Pages Function: POST /api/contact
 * Receives the contact form (JSON), checks it, and emails John through Resend.
 *
 * Environment variables (Cloudflare > Pages project > Settings > Variables and Secrets):
 *   RESEND_API_KEY    secret, from resend.com
 *   CONTACT_TO        where requests land (John's email)
 *   CONTACT_FROM      e.g. "John R Clark & CO <quotes@yourdomain.com>" (domain verified in Resend)
 *   TURNSTILE_SECRET  optional, enables bot check
 */
interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
  TURNSTILE_SECRET?: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });

// Trim, cap the length, and flatten line breaks (used for single-line fields).
const line = (v: unknown, max: number) =>
  String(v ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max);

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Bad request.' }, 400);
  }

  // Honeypot: pretend success so bots move on.
  if (data.company) return json({ ok: true });

  const name = line(data.name, 100);
  const phone = line(data.phone, 40);
  const email = line(data.email, 120);
  const service = line(data.service, 80);
  const message = String(data.message ?? '').trim().slice(0, 4000);
  const veteran = data.veteran ? 'Yes' : 'No';

  if (!name || !phone || !service) {
    return json({ ok: false, error: 'Please fill in your name, phone number, and service.' }, 400);
  }
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return json({ ok: false, error: 'That email address looks off.' }, 400);
  }

  if (env.TURNSTILE_SECRET) {
    const token = String(data['cf-turnstile-response'] ?? '');
    const check = new FormData();
    check.append('secret', env.TURNSTILE_SECRET);
    check.append('response', token);
    const ip = request.headers.get('CF-Connecting-IP');
    if (ip) check.append('remoteip', ip);
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: check,
    });
    const result = (await verify.json()) as { success: boolean };
    if (!result.success) return json({ ok: false, error: 'Bot check failed. Please try again.' }, 400);
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    console.error('Contact form is missing RESEND_API_KEY / CONTACT_TO / CONTACT_FROM');
    return json({ ok: false, error: 'The form is not set up yet.' }, 500);
  }

  const text = [
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || '(not given)'}`,
    `Service: ${service}`,
    `Veteran / military: ${veteran}`,
    '',
    'Project details:',
    message || '(none)',
  ].join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: email || undefined,
      subject: `New estimate request from ${name}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return json({ ok: false, error: 'Could not send your message.' }, 502);
  }

  return json({ ok: true });
};

// Anything other than POST gets a clear answer instead of a confusing 404.
export const onRequest = async () => json({ ok: false, error: 'Method not allowed.' }, 405);
