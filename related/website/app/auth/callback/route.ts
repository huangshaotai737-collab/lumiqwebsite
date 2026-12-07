import { NextResponse } from 'next/server';
import { createClient } from '@/lib/auth/server';
import { safeReturnPath } from '@/lib/generated/platform/auth-policy';
export async function GET(request: Request) {
  const url = new URL(request.url);
  const locale = ['en','zh-hant','ja'].includes(url.searchParams.get('locale') || '') ? url.searchParams.get('locale')! : 'en';
  const fallback = `/${locale}/members`;
  const login = `/${locale}/login`;
  const origin = process.env.APP_ORIGIN;
  const failureRedirect = (reason: 'expired' | 'unavailable') => {
    const target = `${login}?error=${reason}`;
    return new Response(null, {status:303, headers:{
      Location: origin ? new URL(target, origin).href : target,
      'Cache-Control':'private, no-store, max-age=0',
    }});
  };
  let next = safeReturnPath(url.searchParams.get('next'),fallback);
  if (!/^\/(en|zh-hant|ja)(\/|$)/.test(next)) next = fallback;
  const code = url.searchParams.get('code');
  if (code) {
    if (!origin) return failureRedirect('unavailable');
    try {
      const client = await createClient();
      const {error} = await client.auth.exchangeCodeForSession(code);
      if (!error) {
        const response = NextResponse.redirect(new URL(next,origin));
        response.headers.set('Cache-Control','private, no-store, max-age=0');
        return response;
      }
      if (error.status === 429 || (error.status ?? 0) >= 500 || error.name === 'AuthRetryableFetchError') return failureRedirect('unavailable');
    } catch { return failureRedirect('unavailable'); }
  }
  return failureRedirect('expired');
}
