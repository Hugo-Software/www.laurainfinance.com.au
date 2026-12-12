import { NextRequest, NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validation/enquiry';
import { sendEnquiryEmail } from '@/lib/mail';

// In-memory rate limit: 5 submissions per IP per hour
// TODO: Replace with Upstash for production
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 3600_000 });
    return true;
  }

  if (entry.count >= 5) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const raw: Record<string, string> = {};
    formData.forEach((val, key) => {
      raw[key] = String(val);
    });

    const result = enquirySchema.safeParse(raw);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', issues: result.error.issues },
        { status: 400 }
      );
    }

    const data = result.data;

    // Honeypot check — silently succeed if filled
    if (data.company) {
      return NextResponse.json({ ok: true });
    }

    // Rate limit
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many submissions. Please try again later.' },
        { status: 429 }
      );
    }

    // Send email
    const pageUrl = req.headers.get('referer') || '';
    await sendEnquiryEmail(data, pageUrl);

    return NextResponse.json({ ok: true });
  } catch (error) {
    // Never log personal data in production
    if (process.env.NODE_ENV === 'development') {
      console.error('Enquiry error:', error);
    }
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
