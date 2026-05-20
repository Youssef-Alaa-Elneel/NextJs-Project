import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check if session cookie exists
  const session = request.cookies.get('session')?.value;
  
  const { pathname } = request.nextUrl;
  
  // Define public routes that don't require authentication
  const publicRoutes = ['/login', '/register', '/api/auth/login', '/api/auth/register', '/api/auth/me'];
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

  // If user is trying to access a protected route without a session
  if (!session && !isPublicRoute) {
    // Redirect to login page
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If user is already authenticated and tries to access login/register
  if (session && (pathname === '/login' || pathname === '/register' || pathname === '/')) {
    // Redirect them to the games dashboard
    return NextResponse.redirect(new URL('/games', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Apply middleware to all routes except Next.js internals and static files
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
