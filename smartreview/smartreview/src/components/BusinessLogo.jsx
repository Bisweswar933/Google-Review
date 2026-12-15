// Uploaded logo, or a monogram placeholder in the business colour.
export default function BusinessLogo({ business, size = 72 }) {
  const style = { width: size, height: size };
  if (business.logo) return <img className="logo" style={style} src={business.logo} alt={`${business.name} logo`} />;

  const initials = business.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
  return (
    <svg className="logo" style={style} viewBox="0 0 80 80" role="img" aria-label={`${business.name} logo`}>
      <circle cx="40" cy="40" r="39" fill={business.primaryColor} />
      <circle cx="40" cy="40" r="33" fill="none" stroke="#D2B98B" strokeWidth="1.2" />
      <text x="40" y="41" textAnchor="middle" dominantBaseline="central" fill="#fff" fontFamily="DM Sans, sans-serif" fontSize="26" fontWeight="600">
        {initials || '?'}
      </text>
    </svg>
  );
}
