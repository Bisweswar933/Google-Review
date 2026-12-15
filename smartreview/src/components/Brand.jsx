import { Link } from 'react-router-dom';
import { QrCode } from 'lucide-react';

export default function Brand() {
  return (
    <Link to="/" className="brand">
      <QrCode size={22} aria-hidden="true" /> SmartReview
    </Link>
  );
}
