import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_NOTIFICATION_EMAIL || 'Akpgy10@gmail.com';
  if (!apiKey) return NextResponse.json({ ok: false, message: 'Email notifications are not configured yet.' }, { status: 503 });
  try {
    const data = await request.json();
    const safe = (v: unknown) => String(v ?? '').slice(0, 4000).replace(/[<>]/g, '');
    const body = `New portfolio enquiry\n\nName: ${safe(data.name)}\nMobile: ${safe(data.phone)}\nEmail: ${safe(data.email)}\nCompany: ${safe(data.company)}\nProject: ${safe(data.type)}\nBudget: ${safe(data.budget)}\n\nRequirements:\n${safe(data.details)}`;
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'Portfolio Enquiries <onboarding@resend.dev>', to: [to], subject: `New portfolio enquiry — ${safe(data.name)}`, text: body })
    });
    if (!response.ok) return NextResponse.json({ ok: false }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
}
