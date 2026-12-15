import { useEffect } from 'react';

export function useSeo(title, description, noindex = false) {
  useEffect(() => {
    const meta = (name) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.name = name;
        document.head.appendChild(el);
      }
      return el;
    };
    document.title = title;
    if (description) meta('description').content = description;
    meta('robots').content = noindex ? 'noindex, nofollow' : 'index, follow';
  }, [title, description, noindex]);
}
