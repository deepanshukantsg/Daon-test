/* eslint-disable import/prefer-default-export */

// this api was created to be used in 'API from server' and 'API from client' examples;
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

export async function GET() {
  const session = await getServerSession(authOptions);
  return NextResponse.json({ name: session?.user?.name ?? 'Not logged in' });
}
