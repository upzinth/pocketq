import { NextResponse } from 'next/server';
import { dailyReports, predictions } from '@/lib/data';

export async function GET() {
  return NextResponse.json(
    {
      dailyReports,
      predictions
    },
    {
      headers: {
        'Cache-Control': 'no-store'
      }
    }
  );
}
