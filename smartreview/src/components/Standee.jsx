import { QRCodeSVG } from 'qrcode.react';
import BusinessLogo from './BusinessLogo';

// Sized in millimetres so the screen preview and the A5 print are identical.
export default function Standee({ business, url }) {
  return (
    <div className="standee">
      <div className="standee-frame">
        <BusinessLogo business={business} />
        <h1 className="standee-name">{business.name}</h1>
        <p className="standee-rule">Your Feedback Matters</p>
        <div className="standee-qr">
          <QRCodeSVG value={url} level="Q" marginSize={4} bgColor="#FFFFFF" fgColor="#1B2420" title={`QR code for ${business.name}`} />
        </div>
        <p className="standee-cta">SCAN TO SHARE YOUR EXPERIENCE</p>
        <p className="standee-hint">Open your phone camera and point it at the code</p>
        <p className="standee-url">{url.replace(/^https?:\/\//, '')}</p>
      </div>
    </div>
  );
}
