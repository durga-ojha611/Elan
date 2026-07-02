import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check if the user is trying to access an admin route
  if (request.nextUrl.pathname.startsWith('/admin')) {
    
    // In a real application, you would verify the JWT here.
    // However, since we store auth state in Zustand (localStorage) which isn't accessible at the Edge,
    // and the backend issues an httpOnly cookie for the refresh token, 
    // we can check for the existence of the refresh token cookie as a basic edge-level check.
    const hasRefreshToken = request.cookies.has('refreshToken');
    
    // If there's no refresh token, they definitely aren't logged in. Redirect to login.
    if (!hasRefreshToken) {
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
    
    // If they have a token, we let them through the edge middleware.
    // Note: A true role-based check (`role === 'admin'`) needs to happen either:
    // 1. By decoding the JWT at the edge (if access token is in a cookie)
    // 2. Or inside the Admin Layout (Server Component) by making a quick fetch to `/api/auth/me`.
    // For now, this Edge middleware provides the first layer of defense.
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
