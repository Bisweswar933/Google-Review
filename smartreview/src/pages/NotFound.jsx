import { Link } from 'react-router-dom';
import Brand from '../components/Brand';
import { useSeo } from '../hooks/useSeo';

export default function NotFound({ slug }) {
  useSeo('Page not found — SmartReview', '', true);
  return (
    <main className="center-page">
      <Brand />
      <h1>{slug ? 'Business page not found' : 'Page not found'}</h1>
      <p className="muted">
        {slug ? `There is no feedback page at “/${slug}”. Please check the link or ask the staff for help.` : 'The page you are looking for does not exist.'}
      </p>
      <Link className="btn" to="/">Go to SmartReview</Link>
    </main>
  );
}
