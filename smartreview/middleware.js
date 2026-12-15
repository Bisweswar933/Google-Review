import { next } from '@vercel/functions';

export const config = { runtime: 'nodejs', matcher: ['/((?!assets/|favicon.svg).*)'] };

export default function middleware(request) {
  let path = new URL(request.url).pathname;
  try {
    path = decodeURIComponent(path);
  } catch {
    return new Response('Bad request', { status: 400 });
  }
  if (!/^\/+admin(\/|$)/i.test(path)) return next();

  const { ADMIN_USER, ADMIN_PASSWORD } = process.env;
  const expected = 'Basic ' + Buffer.from(`${ADMIN_USER} : ${ADMIN_PASSWORD}`).toString('base64');
  if (ADMIN_USER && ADMIN_PASSWORD && request.headers.get('authorization') === expected) return next();

  return new Response('Sign in required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="SmartReview Admin"', 'Cache-Control': 'no-store' },
  });
}