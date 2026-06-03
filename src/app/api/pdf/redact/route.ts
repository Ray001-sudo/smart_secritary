// PDF Redact Route
import { NextResponse } from 'next/server';
import { redactSensitiveInfo } from '@/actions/pdf-utils';

export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    const result = await redactSensitiveInfo(text);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: 'Redaction failed' }, { status: 500 });
  }
}