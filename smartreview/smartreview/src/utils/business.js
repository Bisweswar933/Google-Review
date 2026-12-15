export const CATEGORIES = ['Restaurant', 'Cafe', 'Hotel', 'Sweet Shop', 'Salon', 'Other Business'];
export const RATINGS = ['Excellent', 'Very Good', 'Good', 'Average', 'Poor'];
const RESERVED = ['admin', 'assets', 'api', 'index', 'favicon'];
const FOOD = ['Restaurant', 'Cafe', 'Hotel', 'Sweet Shop'];

export const aspectsFor = (category) => [
  ...(FOOD.includes(category) ? [{ key: 'food', label: 'Food quality' }] : []),
  { key: 'service', label: 'Service quality' },
  { key: 'staff', label: 'Staff behaviour' },
  { key: 'clean', label: 'Cleanliness' },
];

export const slugify = (text) =>
  text.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');

// Fixed key order, so published and local copies can be compared reliably.
export const normalize = (b) => ({
  slug: b.slug,
  name: b.name.trim(),
  category: b.category,
  logo: b.logo || '',
  description: (b.description || '').trim(),
  primaryColor: b.primaryColor,
  backgroundColor: b.backgroundColor,
  welcomeMessage: (b.welcomeMessage || '').trim(),
  googleReviewUrl: (b.googleReviewUrl || '').trim(),
  draftEnabled: b.draftEnabled !== false,
  createdAt: b.createdAt,
});

export const isPlaceholderUrl = (url) => !url || url.includes('DEMO_PLACEHOLDER');

export function isGoogleUrl(value) {
  try {
    const { protocol, hostname } = new URL(value);
    const hosts = ['google.com', 'google.co.in', 'g.page', 'g.co', 'maps.app.goo.gl'];
    return protocol === 'https:' && hosts.some((h) => hostname === h || hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function validate(form, existingSlugs, isNew) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Enter the business name.';
  if (isNew) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(form.slug)) errors.slug = 'Use small letters, numbers and single hyphens.';
    else if (RESERVED.includes(form.slug)) errors.slug = 'This address is reserved.';
    else if (existingSlugs.includes(form.slug)) errors.slug = 'Another business already uses this address.';
  }
  if (!form.welcomeMessage.trim()) errors.welcomeMessage = 'Add a short welcome message.';
  if (form.googleReviewUrl.trim() && !isGoogleUrl(form.googleReviewUrl.trim()) )
    errors.googleReviewUrl = 'Paste the https Google review link (google.com, g.page or maps.app.goo.gl).';
  // White text sits on the primary colour, and primary text sits on the background.
  if (contrast(form.primaryColor, '#FFFFFF') < 4.5) errors.primaryColor = 'Too light. Pick a darker colour so text stays readable.';
  else if (contrast(form.primaryColor, form.backgroundColor) < 4.5) errors.backgroundColor = 'Pick a lighter background for this primary colour.';
  return errors;
}
