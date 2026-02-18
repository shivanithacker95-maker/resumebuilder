import createIntlMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';

const intlMiddleware = createIntlMiddleware({
  locales: ['en', 'hi', 'es'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
});

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip auth routes
  if (pathname.includes('/api/auth') || pathname.includes('/auth/')) {
    return NextResponse.next();
  }

  // Handle internationalization
  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api/auth|_next|_vercel|.*\\..*).*)'],
};
