import { NextResponse } from 'next/server';
import { queueSnapshot } from '@/lib/data';

export async function GET() {
  return NextResponse.json(queueSnapshot, {
    headers: {
      'Cache-Control': 'no-store'
    }
  });
}
