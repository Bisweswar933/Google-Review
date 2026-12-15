import { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, Download, Printer, RefreshCw } from 'lucide-react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { useBusinesses } from '../../hooks/useBusinesses';
import { businessUrl, siteUrlReady } from '../../utils/site';
import { copyText, downloadFile } from '../../utils/browser';

export default function QrGenerator() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { list, find, isPublished } = useBusinesses();
  const business = find(slug);
  const canvasRef = useRef(null);
  const [version, setVersion] = useState(0);
  const [status, setStatus] = useState('');

  const url = business ? businessUrl(business.slug) : '';
  const ready = business && siteUrlReady && isPublished(business);

  const download = () => {
    downloadFile(canvasRef.current.toDataURL('image/png'), `${business.slug}-qr.png`);
    setStatus('High-resolution PNG downloaded.');
  };

  return (
    <>
      <h1>QR generator</h1>
      <section className="panel">
        <label className="field">
          <span>Select business</span>
          <select value={business?.slug || ''} onChange={(e) => { setStatus(''); navigate(`/admin/qr/${e.target.value}`); }}>
            <option value="" disabled>Choose…</option>
            {list.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
          </select>
        </label>

        {!business ? (
          <div className="empty">
            <p>{list.length ? 'Choose a business to generate its QR code.' : 'Add a business first.'}</p>
            {!list.length && <Link className="btn" to="/admin/new">Add business</Link>}
          </div>
        ) : (
          <div className="qr-layout">
            <motion.div key={`${business.slug}-${version}`} className="qr-preview" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
              <QRCodeSVG value={url} size={260} level="Q" marginSize={4} title={`QR code for ${business.name}`} />
              <strong>{business.name}</strong>
            </motion.div>
            <div>
              <p className="url">{url}</p>
              {!siteUrlReady && <p className="error">Preview only. Set <code>SITE_URL</code> in <code>src/config.js</code> to your live https address and redeploy to unlock download and print.</p>}
              {!isPublished(business) && <p className="error">Not published yet. Customers would see “not found”. Publish and redeploy first.</p>}
              <div className="actions stack">
                <button type="button" className="btn" disabled={!ready} onClick={download}><Download size={16} /> Download QR PNG</button>
                <button type="button" className="btn btn-outline" disabled={!ready} onClick={() => navigate(`/admin/standee/${business.slug}`)}><Printer size={16} /> Print QR standee</button>
                <button type="button" className="btn btn-outline" onClick={async () => setStatus((await copyText(url)) ? 'Link copied.' : 'Could not copy the link.')}><Copy size={16} /> Copy business URL</button>
                <button type="button" className="btn btn-outline" onClick={() => { setVersion(version + 1); setStatus('QR regenerated from the current URL. The same URL always gives the same code.'); }}><RefreshCw size={16} /> Regenerate QR</button>
                <Link to={`/admin/standee/${business.slug}`}>Preview standee design</Link>
              </div>
              <p className="status" role="status">{status}</p>
            </div>
            <div hidden>
              <QRCodeCanvas key={url} ref={canvasRef} value={url} size={2048} level="Q" marginSize={4} bgColor="#FFFFFF" fgColor="#1B2420" />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
