import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/protected'];

export async function middleware(request: NextRequest) {
  // protected routes
  const session = request.cookies.get('next-auth.session-token');
  if (!session && protectedRoutes.includes(request.nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/api/auth/signin', request.url));
  }
  return NextResponse.next();
}

// Add your protected routes, or apis
export const config = {
  matcher: '/((?!api|_next/static|_next/image|favicon.ico).*)', // ['/protected/:path*', '/api/:function*'],
};
