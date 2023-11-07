import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/protected'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const session = request.cookies.get('next-auth.session-token');
  if (!session && protectedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/api/auth/signin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)',
};
