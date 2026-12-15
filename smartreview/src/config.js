/* ─── EDIT THIS FILE FIRST ─── */

// Your live website address, without a trailing slash.
// Example: 'https://my-smartreview.vercel.app'
// QR download and standee printing stay locked until this is filled in,
// so you can never print a QR that points to localhost.
export const SITE_URL = 'https://smartreview-eta.vercel.app';

// Shown in the contact section. WhatsApp number: country code + number, digits only.
export const CONTACT = {
  whatsapp: '', // e.g. '919876543210'
  email: '', // e.g. 'hello@yourdomain.in'
};

// Placeholder prices. Change them to what you actually charge.
export const PLANS = [
  { name: 'Single Outlet', price: '₹1,499', period: 'one-time setup', points: ['Your own feedback page', 'Unique QR code', 'Printable A5 standee design', 'Logo and brand colours'] },
  { name: 'Care Plan', price: '₹299', period: 'per month', points: ['Everything in Single Outlet', 'Link and content updates', 'Fresh standee file on request', 'WhatsApp support'], featured: true },
  { name: 'Multi-Outlet', price: 'Custom', period: 'for 3 or more branches', points: ['One page and QR per branch', 'Consistent branding', 'Setup for every outlet', 'Priority support'] },
];
