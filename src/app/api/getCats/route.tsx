import { NextResponse } from 'next/server';

export async function GET() {
  const res = await fetch(
    'https://api.thecatapi.com/v1/images/search?limit=10',
    {
      headers: { 'x-api-key': process.env.CAT_API_KEY },
    },
  );
  const data = await res.json();
  return NextResponse.json({ data });
}
