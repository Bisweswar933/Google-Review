import BusinessLogo from './BusinessLogo';
import { RATINGS } from '../utils/business';

export default function PhoneMockup({ business }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-notch" />
      <div className="phone-screen" style={{ '--brand': business.primaryColor, background: business.backgroundColor }}>
        <BusinessLogo business={business} size={54} />
        <strong className="phone-name">{business.name}</strong>
        <span className="phone-small">{business.welcomeMessage}</span>
        <h3>How Was Your Experience?</h3>
        <span className="phone-small">Your honest feedback helps us improve.</span>
        <div className="phone-options">
          {RATINGS.map((r) => <span key={r}>{r}</span>)}
        </div>
        <span className="phone-button">Continue to Google Reviews</span>
      </div>
    </div>
  );
}
