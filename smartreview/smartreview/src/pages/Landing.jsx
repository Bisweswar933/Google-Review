import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Menu, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import Brand from '../components/Brand';
import PhoneMockup from '../components/PhoneMockup';
import { useBusinesses } from '../hooks/useBusinesses';
import { useSeo } from '../hooks/useSeo';
import { businessUrl } from '../utils/site';
import { CONTACT, PLANS } from '../config';

const LINKS = [['product', 'Product'], ['how', 'How it works'], ['demo', 'Demo'], ['pricing', 'Pricing'], ['contact', 'Contact']];
const STEPS = [
  ['We set up your page', 'Your name, logo, colours and Google Review link on your own web address.'],
  ['You place the standee', 'Print the A5 QR standee and keep it at the counter or on tables.'],
  ['Customers scan and share', 'They rate their visit, edit a draft if they like, and post on Google themselves.'],
];
const BENEFITS = [
  ['Easy to ask', 'A standee asks politely, so your staff do not have to.'],
  ['No app needed', 'The page opens straight from the phone camera.'],
  ['Your brand first', 'Customers see your logo and colours, not a generic form.'],
  ['Fair to everyone', 'Every customer gets the same Google Review button, which keeps your review requests honest.'],
];

function Reveal({ id, className = '', children }) {
  return (
    <motion.section id={id} className={`section ${className}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}>
      <div className="wrap">{children}</div>
    </motion.section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', business: '', message: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const ready = CONTACT.whatsapp || CONTACT.email;

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.business.trim()) return setError('Please enter your name and business name.');
    if (!ready) return setError('Contact details are not set up yet. Add them in src/config.js.');
    setError('');
    const text = `Hello, I am ${form.name} from ${form.business}. ${form.message}`.trim();
    if (CONTACT.whatsapp) window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    else window.location.href = `mailto:${CONTACT.email}?subject=SmartReview enquiry&body=${encodeURIComponent(text)}`;
  };

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <label className="field"><span>Your name</span><input value={form.name} onChange={set('name')} autoComplete="name" /></label>
      <label className="field"><span>Business name</span><input value={form.business} onChange={set('business')} autoComplete="organization" /></label>
      <label className="field"><span>Message (optional)</span><textarea rows={3} value={form.message} onChange={set('message')} /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn">{CONTACT.whatsapp || !CONTACT.email ? 'Send on WhatsApp' : 'Send email'}</button>
    </form>
  );
}

export default function Landing() {
  const [open, setOpen] = useState(false);
  const { list } = useBusinesses();
  const demo = list[0];
  useSeo('SmartReview — Make Customer Feedback Simple', 'QR feedback pages and Google review assistance for restaurants, cafes, hotels, sweet shops and salons.');

  // Plain anchors would be fine, but this keeps the URL clean for the router.
  const go = (id) => () => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <>
      <header className="nav">
        <div className="wrap nav-row">
          <Brand />
          <button type="button" className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <nav className={open ? 'nav-links is-open' : 'nav-links'}>
            {LINKS.map(([id, label]) => <button type="button" key={id} onClick={go(id)}>{label}</button>)}
            <Link to="/admin">Admin</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="section hero">
          <div className="wrap split">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
              <p className="eyebrow">For restaurants, sweet shops, hotels and salons</p>
              <h1>Make Customer Feedback Simple.</h1>
              <p className="lead">One scan. A smoother feedback experience. Help your customers share genuine experiences with your business.</p>
              <div className="actions">
                {demo && <Link className="btn" to={`/${demo.slug}`}>View Live Demo <ArrowRight size={16} /></Link>}
                <button type="button" className="btn btn-outline" onClick={go('contact')}>Get Started</button>
              </div>
            </motion.div>
            {demo && <PhoneMockup business={demo} />}
          </div>
        </section>

        <Reveal id="product" className="section-white">
          <div className="split">
            <h2>A feedback page of your own, one scan away.</h2>
            <p className="lead">SmartReview gives each business a branded page and a printable QR standee. Customers say how their visit went, get help putting it into words, and continue to Google to post it in their own name.</p>
          </div>
        </Reveal>

        <Reveal id="how">
          <h2>How it works</h2>
          <ol className="steps">
            {STEPS.map(([title, text]) => <li key={title}><h3>{title}</h3><p className="muted">{text}</p></li>)}
          </ol>
        </Reveal>

        <Reveal id="demo" className="section-green">
          <h2>Try the QR system</h2>
          <p>Scan a code with your phone, or open the page here.</p>
          <ul className="demo-grid">
            {list.slice(0, 3).map((b) => (
              <motion.li key={b.slug} whileHover={{ y: -4 }}>
                <QRCodeSVG value={businessUrl(b.slug)} size={148} marginSize={4} level="Q" />
                <strong>{b.name}</strong>
                <Link to={`/${b.slug}`}>Open page</Link>
              </motion.li>
            ))}
          </ul>
        </Reveal>

        <Reveal id="benefits">
          <h2>Benefits for your business</h2>
          <ul className="benefits">
            {BENEFITS.map(([title, text]) => <li key={title}><h3>{title}</h3><p className="muted">{text}</p></li>)}
          </ul>
        </Reveal>

        <Reveal id="pricing" className="section-white">
          <h2>Simple pricing</h2>
          <ul className="plans">
            {PLANS.map((p) => (
              <li key={p.name} className={p.featured ? 'plan is-featured' : 'plan'}>
                <h3>{p.name}</h3>
                <p className="price">{p.price}</p>
                <p className="muted">{p.period}</p>
                <ul>{p.points.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul>
                <button type="button" className={p.featured ? 'btn' : 'btn btn-outline'} onClick={go('contact')}>Get Started</button>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal id="contact">
          <div className="split">
            <div>
              <h2>Bring SmartReview to your counter</h2>
              <p className="lead">Tell us your business name and we will prepare a demo page for you.</p>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </main>

      <footer className="footer">
        <div className="wrap nav-row"><Brand /><p>© {new Date().getFullYear()} SmartReview. Not affiliated with Google.</p></div>
      </footer>
    </>
  );
}
