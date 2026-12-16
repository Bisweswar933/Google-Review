import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, ExternalLink } from 'lucide-react';
import BusinessLogo from '../components/BusinessLogo';
import Modal from '../components/Modal';
import NotFound from './NotFound';
import { useBusinesses } from '../hooks/useBusinesses';
import { useSeo } from '../hooks/useSeo';
import { aspectsFor, isPlaceholderUrl, RATINGS } from '../utils/business';
import { buildDraft } from '../utils/draft';
import { copyText } from '../utils/browser';
import { burstEmoji, flyEmoji } from '../utils/fly';

// Faces shown above each option, in the same order as RATINGS in utils/business.js
const FACES = ['🤩', '😄', '🙂', '😐', '😞'];

function RatingGroup({ name, legend, value, onChange, large, fly }) {
  return (
    <fieldset className={large ? 'ratings ratings-large' : 'ratings'}>
      <legend>{legend}</legend>
      <div className="chips">
        {RATINGS.map((r, i) => (
          <motion.label key={r} whileTap={{ scale: 0.9 }} whileHover={{ y: -3 }} className={value === r ? 'chip is-on' : 'chip'}>
            {/* Clicking a selected option again clears it. */}
            <input type="radio" name={name} checked={value === r} onChange={(e) => { onChange(r); fly?.(FACES[i], e.target.closest('label').querySelector('.face')); }} onClick={() => value === r && onChange('')} />
            <span className="face" aria-hidden="true">{FACES[i]}</span>
            <span>{r}</span>
          </motion.label>
        ))}
      </div>
    </fieldset>
  );
}

function FeedbackForm({ business }) {
  const [overall, setOverall] = useState('');
  const [ratings, setRatings] = useState({});
  const [comment, setComment] = useState('');
  const [draft, setDraft] = useState('');
  const [edited, setEdited] = useState(false);
  const [status, setStatus] = useState('');
  const [demoNotice, setDemoNotice] = useState(false);

  const aspects = aspectsFor(business.category);
  const answered = [overall, ...aspects.map((a) => ratings[a.key]), comment.trim()].filter(Boolean).length;
  const total = aspects.length + 2;
  const demo = isPlaceholderUrl(business.googleReviewUrl);

  // The draft follows the customer's choices until they start typing in it themselves.
  useEffect(() => {
    if (!business.draftEnabled || edited) return;
    setDraft(answered ? buildDraft({ businessName: business.name, overall, aspects, ratings, comment }) : '');
  }, [overall, ratings, comment, edited]); // eslint-disable-line react-hooks/exhaustive-deps

  const fly = business.draftEnabled ? (char, el) => flyEmoji(char, el, document.getElementById('fb-tray')) : undefined;
  const chips = [['overall', 'Overall', overall], ...aspects.map((a) => [a.key, a.label, ratings[a.key]])]
    .filter(([, , v]) => v)
    .map(([key, label, v]) => ({ key, label, face: FACES[RATINGS.indexOf(v)] }));

  const copy = async (e) => {
    const button = e.currentTarget;
    const ok = await copyText(draft);
    setStatus(ok ? 'Review copied. Paste it on Google.' : 'Could not copy. Select the text and copy it manually.');
    if (ok) burstEmoji([...new Set(chips.map((c) => c.face))], button);
  };

  // The same button for every customer, whatever they rated.
  const googleButton = !business.googleReviewUrl ? (
    <p className="muted">Google Reviews is not set up for this business yet.</p>
  ) : demo ? (
    <button type="button" className="btn" onClick={() => setDemoNotice(true)}>Continue to Google Reviews <ExternalLink size={16} /></button>
  ) : (
    <a className="btn" href={business.googleReviewUrl} target="_blank" rel="noopener noreferrer">Continue to Google Reviews <ExternalLink size={16} /></a>
  );

  return (
    <main className="fb" style={{ '--brand': business.primaryColor, '--paper': business.backgroundColor }}>
      <div className="progress" role="progressbar" aria-label="Feedback progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answered}>
        <motion.span animate={{ width: `${(answered / total) * 100}%` }} />
      </div>
      <div className="fb-inner">
        <header className="fb-hero">
          <span className="fb-logo"><BusinessLogo business={business} size={92} /></span>
          <p className="fb-name">{business.name}</p>
          <p className="fb-welcome">{business.welcomeMessage}</p>
        </header>

        <div className="fb-title">
          <h1>How Was Your Experience?</h1>
          <p className="muted">Your honest feedback helps us improve.</p>
          <p className="fb-count" aria-live="polite">{answered} of {total} shared</p>
        </div>

        <form className="fb-card" onSubmit={(e) => e.preventDefault()}>
          <RatingGroup large fly={fly} name="overall" legend="Overall experience" value={overall} onChange={setOverall} />
          {aspects.map((a) => (
            <RatingGroup key={a.key} fly={fly} name={a.key} legend={a.label} value={ratings[a.key]} onChange={(v) => setRatings((r) => ({ ...r, [a.key]: v }))} />
          ))}
          <label className="field">
            <span>Anything else? (optional)</span>
            <textarea rows={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write in your own words" />
          </label>
        </form>

        {business.draftEnabled && (
          <section className="fb-card" id="fb-draft-box">
            <h2 className="draft-title">Your review draft</h2>
            <div className="tray" id="fb-tray">
              {chips.length === 0 && <span className="muted small">Tap an emoji above. It will fly here.</span>}
              {chips.map((c) => (
                <span key={c.key + c.face} className="tray-chip"><span>{c.face}</span><small>{c.label}</small></span>
              ))}
            </div>
            <label className="field">
              <span>Edit your draft freely</span>
              <textarea rows={5} value={draft} placeholder="Your draft will appear here as you choose" onChange={(e) => { setDraft(e.target.value); setEdited(true); }} />
            </label>
            {edited && <button type="button" className="btn btn-outline btn-small" onClick={() => setEdited(false)}>Reset draft from my choices</button>}
            <p className="notice">Please review your draft and only share an honest description of your actual experience.</p>
            <button type="button" className="btn btn-outline" onClick={copy} disabled={!draft.trim()}><Copy size={16} /> Copy Review</button>
            <p className="status" role="status">{status}</p>
          </section>
        )}

        <section className="fb-google">
          {googleButton}
          <p className="muted small">You write, check and submit the review yourself on Google. Nothing is posted automatically.</p>
        </section>
        <footer className="fb-footer">Powered by <Link to="/">SmartReview</Link></footer>
      </div>

      {demoNotice && (
        <Modal title="Demo review link" onClose={() => setDemoNotice(false)}>
          <p>This business still has a placeholder Google Review link, so Google will not open its real review form. Add the real link in the admin dashboard.</p>
          <div className="actions">
            <a className="btn" href={business.googleReviewUrl} target="_blank" rel="noopener noreferrer">Open placeholder anyway</a>
            <button type="button" className="btn btn-outline" onClick={() => setDemoNotice(false)}>Close</button>
          </div>
        </Modal>
      )}
    </main>
  );
}

export default function Feedback() {
  const { slug } = useParams();
  const business = useBusinesses().find(slug);
  useSeo(
    business ? `Share your experience — ${business.name}` : 'Page not found — SmartReview',
    business ? `Give honest feedback about ${business.name}.` : '',
    true,
  );
  if (!business) return <NotFound slug={slug} />;
  return <FeedbackForm key={slug} business={business} />;
}
