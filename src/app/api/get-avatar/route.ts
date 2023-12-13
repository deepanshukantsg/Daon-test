// Edge Functions example:

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

export const config = { runtime: 'edge' };

export async function GET(request: { url: string }) {
  const session = await getServerSession(authOptions);

  return NextResponse.json({
    avatar: session?.user?.image,
    name: `Hello, from ${request.url} I'm now an Edge Function!`,
  });
}
