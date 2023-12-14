// Edge Functions example:

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/components/utils/authOptions';

// TODO build is throwing error with crypto on nextAuth when using edge runtime
// export const runtime = 'edge';

export async function GET() {
  const session = await getServerSession(authOptions);

  return NextResponse.json({
    avatar: session?.user?.image,
    name: 'Hello!',
  });
}
