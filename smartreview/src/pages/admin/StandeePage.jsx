import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import Standee from '../../components/Standee';
import NotFound from '../NotFound';
import { useBusinesses } from '../../hooks/useBusinesses';
import { useSeo } from '../../hooks/useSeo';
import { businessUrl, siteUrlReady } from '../../utils/site';
import { downloadFile } from '../../utils/browser';

export default function StandeePage() {
  const { slug } = useParams();
  const { find, isPublished } = useBusinesses();
  const business = find(slug);
  const canvasRef = useRef(null);
  const [busy, setBusy] = useState(false);
  useSeo(`Standee — ${business?.name || 'SmartReview'}`, '', true);

  if (!business) return <NotFound slug={slug} />;
  const url = businessUrl(business.slug);
  const ready = siteUrlReady && isPublished(business);

  const print = async () => {
    setBusy(true);
    await document.fonts.ready;
    setBusy(false);
    window.print();
  };

  return (
    <div className={ready ? 'standee-page' : 'standee-page is-draft'}>
      <div className="standee-bar no-print">
        <Link to={`/admin/qr/${slug}`}><ArrowLeft size={16} /> Back</Link>
        <button type="button" className="btn" disabled={!ready || busy} onClick={print}><Printer size={16} /> {busy ? 'Preparing…' : 'Print Standee'}</button>
        <button type="button" className="btn btn-outline" disabled={!ready} onClick={() => downloadFile(canvasRef.current.toDataURL('image/png'), `${slug}-qr.png`)}><Download size={16} /> Download QR PNG</button>
        <p className="muted">
          {ready ? 'In the print window choose A5, margins “None”, scale 100%, and turn on “Background graphics”.'
            : 'Preview only. Set SITE_URL, publish this business and redeploy before printing.'}
        </p>
      </div>
      <Standee business={business} url={url} />
      <p className="draft-warning">Preview only — do not print.</p>
      <div hidden><QRCodeCanvas ref={canvasRef} value={url} size={2048} level="Q" marginSize={4} bgColor="#FFFFFF" fgColor="#1B2420" /></div>
    </div>
  );
}
