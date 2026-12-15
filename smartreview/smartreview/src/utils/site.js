import { SITE_URL } from '../config';

const clean = SITE_URL.trim().replace(/\/+$/, '');

export const siteUrlReady = /^https:\/\/(?!localhost|127\.)[^/\s]+\.[^/\s]+$/i.test(clean);

// Downloaded and printed QR codes always use SITE_URL. The fallback is for on-screen preview only.
export const businessUrl = (slug) => `${siteUrlReady ? clean : window.location.origin}/${slug}`;
