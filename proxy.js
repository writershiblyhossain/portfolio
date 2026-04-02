import { auth } from './auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const isAdminRoute = req.nextUrl.pathname.startsWith('/st/zaroon/admin');
  const isLoginPage = req.nextUrl.pathname === '/st/zaroon/admin/panel';
  const isAuthenticated = !!req.auth;

  if (isAdminRoute && !isLoginPage && !isAuthenticated) {
    return NextResponse.redirect(new URL('/st/zaroon/admin/panel', req.url));
  }

  if (isLoginPage && isAuthenticated) {
    return NextResponse.redirect(new URL('/st/zaroon/admin/dashboard', req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/st/zaroon/admin/:path*'],
};
