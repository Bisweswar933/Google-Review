import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Pencil, QrCode, Trash2 } from 'lucide-react';
import BusinessLogo from '../../components/BusinessLogo';
import Modal from '../../components/Modal';
import { useBusinesses } from '../../hooks/useBusinesses';
import { isPlaceholderUrl } from '../../utils/business';

export default function Dashboard() {
  const { list, isPublished, remove, pendingRemovals } = useBusinesses();
  const [query, setQuery] = useState('');
  const [doomed, setDoomed] = useState(null);
  const [error, setError] = useState('');

  const shown = list.filter((b) => `${b.name} ${b.category} ${b.slug}`.toLowerCase().includes(query.toLowerCase()));
  const recent = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
  const stats = [
    ['Total businesses', list.length],
    ['Google link set', list.filter((b) => !isPlaceholderUrl(b.googleReviewUrl)).length],
    ['Published', list.filter(isPublished).length],
  ];

  const confirmDelete = () => {
    try {
      remove(doomed.slug);
      setDoomed(null);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h1>Overview</h1>
      <ul className="stats">{stats.map(([label, n]) => <li key={label}><strong>{n}</strong><span>{label}</span></li>)}</ul>
      {pendingRemovals.length > 0 && <p className="error">Deleted here but still live until you publish: {pendingRemovals.join(', ')}</p>}

      <section className="panel">
        <div className="panel-head">
          <h2>Businesses</h2>
          <input type="search" aria-label="Search businesses" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        {shown.length === 0 ? (
          <div className="empty">
            <p>{list.length ? 'No business matches your search.' : 'No businesses yet.'}</p>
            {!list.length && <Link className="btn" to="/admin/new">Add your first business</Link>}
          </div>
        ) : (
          <ul className="rows">
            {shown.map((b) => (
              <li key={b.slug}>
                <BusinessLogo business={b} size={44} />
                <div className="row-main">
                  <strong>{b.name}</strong>
                  <span className="muted">{b.category} · /{b.slug}</span>
                  <span className="tags">
                    <em className={isPublished(b) ? 'tag ok' : 'tag'}>{isPublished(b) ? 'Published' : 'Not published'}</em>
                    {isPlaceholderUrl(b.googleReviewUrl) && <em className="tag">Demo / missing review link</em>}
                  </span>
                </div>
                <div className="row-actions">
                  <Link className="btn btn-small" to={`/admin/qr/${b.slug}`}><QrCode size={15} /> Generate QR Code</Link>
                  <Link className="icon" to={`/${b.slug}`} target="_blank" aria-label={`Open ${b.name} page`}><ExternalLink size={17} /></Link>
                  <Link className="icon" to={`/admin/edit/${b.slug}`} aria-label={`Edit ${b.name}`}><Pencil size={17} /></Link>
                  <button type="button" className="icon" onClick={() => setDoomed(b)} aria-label={`Delete ${b.name}`}><Trash2 size={17} /></button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <h2>Recent additions</h2>
        {recent.length === 0 ? <p className="muted">Nothing added yet.</p> : (
          <ul className="recent">{recent.map((b) => <li key={b.slug}><Link to={`/admin/edit/${b.slug}`}>{b.name}</Link><span className="muted">{b.createdAt}</span></li>)}</ul>
        )}
      </section>

      {doomed && (
        <Modal title={`Delete ${doomed.name}?`} onClose={() => setDoomed(null)}>
          <p>Its page and any printed QR standee will stop working once you publish this change.</p>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="actions">
            <button type="button" className="btn btn-danger" onClick={confirmDelete}>Delete business</button>
            <button type="button" className="btn btn-outline" onClick={() => setDoomed(null)}>Cancel</button>
          </div>
        </Modal>
      )}
    </>
  );
}
