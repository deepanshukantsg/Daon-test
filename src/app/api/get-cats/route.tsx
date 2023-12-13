import { NextResponse } from 'next/server';

// route handlers are useful to call apis on client side and keep the api key secret.
// this route is an example but its not used in the app.

export async function GET() {
  const headers = new Headers();
  headers.append('x-api-key', process.env.CAT_API_KEY || '');

  const res = await fetch('/api/getCats', { headers });
  const data = await res.json();

  return NextResponse.json({ data });
}
