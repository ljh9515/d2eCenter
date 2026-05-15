import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email } = body;

  if (!email) {
    return NextResponse.json({ error: '필수 항목이 누락되었습니다.' }, { status: 400 });
  }

  // General inquiry (from FAQ modal)
  if (body.message !== undefined) {
    const { name, message } = body;
    if (!name || !message) {
      return NextResponse.json({ error: '필수 항목이 누락되었습니다.' }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: 'D2E <onboarding@resend.dev>',
      to: 'd2e@amolabs.io',
      replyTo: email,
      subject: `[D2E 문의] ${name}`,
      html: `
        <div style="font-family: monospace; background: #05080a; color: #e7efe9; padding: 32px; max-width: 520px;">
          <div style="color: oklch(0.84 0.19 150); font-size: 11px; letter-spacing: 0.15em; margin-bottom: 24px;">D2E · INQUIRY</div>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 10px 0; color: #9aa8a0; width: 80px;">Name</td><td style="padding: 10px 0;">${name}</td></tr>
            <tr><td style="padding: 10px 0; color: #9aa8a0;">Email</td><td style="padding: 10px 0;">${email}</td></tr>
          </table>
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(170,220,190,0.14);">
            <div style="color: #9aa8a0; font-size: 11px; margin-bottom: 8px;">Message</div>
            <div style="line-height: 1.7;">${message.replace(/\n/g, '<br/>')}</div>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json({ error: '전송에 실패했습니다.' }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  }

  // Data market request
  const { company, dataType, otherDetail } = body;
  if (!company || !dataType) {
    return NextResponse.json({ error: '필수 항목이 누락되었습니다.' }, { status: 400 });
  }

  const dataTypeLabels: Record<string, string> = {
    'ev-efficiency': 'EV Efficiency Data',
    'routing-patterns': 'Routing Patterns',
    'charging-infra': 'Charging Infrastructure',
    'battery-health': 'Battery Health Insights',
    'other': '기타',
  };

  const otherRow = dataType === 'other' && otherDetail
    ? `<tr><td style="padding: 10px 0; color: #9aa8a0; width: 120px; vertical-align: top;">상세 내용</td><td style="padding: 10px 0;">${otherDetail.replace(/\n/g, '<br/>')}</td></tr>`
    : '';

  const { error } = await resend.emails.send({
    from: 'D2E Data Market <onboarding@resend.dev>',
    to: 'd2e@amolabs.io',
    replyTo: email,
    subject: `[D2E 데이터 문의] ${company}`,
    html: `
      <div style="font-family: monospace; background: #05080a; color: #e7efe9; padding: 32px; max-width: 520px;">
        <div style="color: oklch(0.84 0.19 150); font-size: 11px; letter-spacing: 0.15em; margin-bottom: 24px;">D2E DATA MARKET · CUSTOM REQUEST</div>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 10px 0; color: #9aa8a0; width: 120px;">Company</td><td style="padding: 10px 0;">${company}</td></tr>
          <tr><td style="padding: 10px 0; color: #9aa8a0;">Email</td><td style="padding: 10px 0;">${email}</td></tr>
          <tr><td style="padding: 10px 0; color: #9aa8a0;">Data Type</td><td style="padding: 10px 0;">${dataTypeLabels[dataType] ?? dataType}</td></tr>
          ${otherRow}
        </table>
      </div>
    `,
  });

  if (error) {
    return NextResponse.json({ error: '전송에 실패했습니다.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
