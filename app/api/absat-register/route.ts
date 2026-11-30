import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// Light in-memory throttle: 5 submissions / 10 min / IP.
const hits = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const bad = (error: string, status = 400) =>
  NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  const url = process.env.ABSAT_SHEET_WEBHOOK_URL;
  const secret = process.env.ABSAT_SHEET_SECRET;
  if (!url || !secret)
    return bad('Registration is temporarily unavailable. Please call the admissions office.', 503);

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  if (throttled(ip)) return bad('Too many attempts. Please try again in a few minutes.', 429);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad('Invalid request.');
  }

  // Honeypot
  if (typeof body.website === 'string' && body.website) return NextResponse.json({ ok: true });

  // Validate required fields
  const name   = (typeof body.name   === 'string' ? body.name   : '').trim().slice(0, 120);
  const email  = (typeof body.email  === 'string' ? body.email  : '').trim().slice(0, 120);
  const mobile = (typeof body.mobile === 'string' ? body.mobile : '').trim().slice(0, 13);
  const program = (typeof body.program === 'string' ? body.program : '').trim().slice(0, 100);
  const testMode = (typeof body.testMode === 'string' ? body.testMode : '').trim().slice(0, 60);

  if (!name)    return bad('Please enter your full name.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('Please enter a valid email address.');
  if (!mobile || !/^[0-9\-\s]{10,13}$/.test(mobile)) return bad('Please enter a valid 10-digit mobile number.');
  if (!program) return bad('Please select a programme.');

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        secret,
        form: 'absat',
        submittedAt: new Date().toISOString(),
        data: { name, email, mobile, program, testMode },
      }),
      redirect: 'follow',
      signal: AbortSignal.timeout(15_000),
    });

    const text = await res.text();
    let json: { ok?: boolean; error?: string } = {};
    try { json = JSON.parse(text); } catch { /* non-JSON response */ }

    if (!res.ok || json.ok !== true) {
      console.error('[absat-register] sheet webhook rejected', res.status, text.slice(0, 500));
      // Surface the script's own error message if present
      const scriptError = json.error ? ` (${json.error})` : '';
      return bad(`We could not save your registration. Please try again or call admissions.${scriptError}`, 502);
    }
  } catch (err) {
    console.error('[absat-register] sheet webhook failed', err);
    return bad('We could not save your registration. Please try again or call admissions.', 502);
  }

  return NextResponse.json({ ok: true });
}
