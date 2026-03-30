import { NextResponse } from 'next/server';
import { seoDefaults, siteSettings } from '@/lib/data';

export async function GET() {
  return NextResponse.json(
    {
      seoDefaults,
      siteSettings
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=300'
      }
    }
  );
}
