import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import BusinessLogo from '../../components/BusinessLogo';
import { useBusinesses } from '../../hooks/useBusinesses';
import { CATEGORIES, slugify, validate } from '../../utils/business';
import { readLogo } from '../../utils/browser';

const blank = {
  slug: '', name: '', category: CATEGORIES[0], logo: '', description: '', primaryColor: '#244638',
  backgroundColor: '#F7F5EF', welcomeMessage: 'Thank you for visiting us.', googleReviewUrl: '', draftEnabled: true,
};

function Form({ existing }) {
  const { list, save } = useBusinesses();
  const navigate = useNavigate();
  const isNew = !existing;
  const [form, setForm] = useState(existing || blank);
  const [slugTouched, setSlugTouched] = useState(false);
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setName = (name) => setForm((f) => ({ ...f, name, ...(isNew && !slugTouched ? { slug: slugify(name) } : {}) }));

  const upload = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      set('logo', await readLogo(file));
      setErrors((x) => ({ ...x, logo: '' }));
    } catch (err) {
      setErrors((x) => ({ ...x, logo: err.message }));
    }
    setUploading(false);
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form, list.map((b) => b.slug), isNew);
    setErrors(found);
    if (Object.keys(found).length) return;
    try {
      save({ ...form, createdAt: form.createdAt || new Date().toLocaleDateString('en-CA') });
      navigate('/admin');
    } catch (err) {
      setErrors({ form: err.message });
    }
  };

  const field = (key, label, input, hint) => (
    <label className="field">
      <span>{label}</span>
      {input}
      {hint && <small className="muted">{hint}</small>}
      {errors[key] && <small className="error" role="alert">{errors[key]}</small>}
    </label>
  );
  const text = (key, props) => <input value={form[key]} onChange={(e) => set(key, e.target.value)} aria-invalid={!!errors[key]} {...props} />;

  return (
    <>
      <h1>{isNew ? 'Add a business' : `Edit ${existing.name}`}</h1>
      <form className="panel form" onSubmit={submit} noValidate>
        {field('name', 'Business name', <input value={form.name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} maxLength={60} />)}
        {field('slug', 'Page address (slug)',
          <input value={form.slug} disabled={!isNew} aria-invalid={!!errors.slug} maxLength={40}
            onChange={(e) => { setSlugTouched(true); set('slug', e.target.value.toLowerCase().replace(/\s+/g, '-')); }} />,
          isNew ? `Page will be /${form.slug || 'your-business'}. It cannot be changed later.` : 'Locked, because printed QR codes point to it.')}
        {field('category', 'Category', <select value={form.category} onChange={(e) => set('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>)}

        <div className="logo-row">
          <BusinessLogo business={{ ...form, name: form.name || '?' }} size={64} />
          {field('logo', uploading ? 'Processing logo…' : 'Business logo (PNG, JPG, WebP)', <input type="file" accept="image/png,image/jpeg,image/webp" onChange={upload} />)}
          {form.logo && <button type="button" className="link" onClick={() => set('logo', '')}>Remove logo</button>}
        </div>

        {field('description', 'Business description', <textarea rows={2} maxLength={200} value={form.description} onChange={(e) => set('description', e.target.value)} />)}
        <div className="two">
          {field('primaryColor', 'Primary colour', text('primaryColor', { type: 'color' }))}
          {field('backgroundColor', 'Background colour', text('backgroundColor', { type: 'color' }))}
        </div>
        {field('welcomeMessage', 'Welcome message', text('welcomeMessage', { maxLength: 120 }))}
        {field('googleReviewUrl', 'Google Review URL', text('googleReviewUrl', { type: 'url', placeholder: 'https://g.page/r/…/review' }),
          'In Google Business Profile, choose “Ask for reviews” and copy the link. You can leave this empty for now.')}
        <label className="check">
          <input type="checkbox" checked={form.draftEnabled} onChange={(e) => set('draftEnabled', e.target.checked)} />
          Offer customers a review draft
        </label>

        {errors.form && <p className="error" role="alert">{errors.form}</p>}
        {Object.values(errors).some(Boolean) && !errors.form && <p className="error">Please fix the highlighted fields.</p>}
        <div className="actions">
          <button className="btn" disabled={uploading}>{isNew ? 'Add business' : 'Save changes'}</button>
          <Link className="btn btn-outline" to="/admin">Cancel</Link>
        </div>
      </form>
    </>
  );
}

export default function BusinessForm() {
  const { slug } = useParams();
  const existing = useBusinesses().find(slug);
  if (slug && !existing) return <div className="empty"><p>That business no longer exists.</p><Link className="btn" to="/admin">Back to overview</Link></div>;
  return <Form key={slug || 'new'} existing={slug ? existing : null} />;
}
