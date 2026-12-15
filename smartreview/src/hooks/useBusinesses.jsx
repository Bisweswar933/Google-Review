import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { businesses as published } from '../data/businesses';
import { normalize } from '../utils/business';

// Only local CHANGES are stored, so a new deployment is never hidden by old browser data.
const KEY = 'smartreview:changes:v1';
const EMPTY = { saved: {}, removed: [] };

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return data?.saved && Array.isArray(data.removed) ? data : EMPTY;
  } catch {
    return EMPTY;
  }
}

const liveMap = new Map(published.map((b) => [b.slug, JSON.stringify(normalize(b))]));
const Ctx = createContext(null);

export function BusinessProvider({ children }) {
  const [changes, setChanges] = useState(load);

  useEffect(() => {
    const sync = (e) => e.key === KEY && setChanges(load());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const value = useMemo(() => {
    const all = new Map(published.map((b) => [b.slug, b]));
    Object.values(changes.saved).forEach((b) => all.set(b.slug, b));
    changes.removed.forEach((slug) => all.delete(slug));
    const list = [...all.values()].map(normalize);

    const commit = (next) => {
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        throw new Error('Browser storage is full or blocked. Try a smaller logo.');
      }
      setChanges(next);
    };

    return {
      list,
      find: (slug) => list.find((b) => b.slug === slug),
      isPublished: (b) => liveMap.get(b.slug) === JSON.stringify(b),
      pendingRemovals: changes.removed.filter((s) => liveMap.has(s)),
      hasChanges:
        list.some((b) => liveMap.get(b.slug) !== JSON.stringify(b)) || changes.removed.some((s) => liveMap.has(s)),
      save: (b) =>
        commit({
          saved: { ...changes.saved, [b.slug]: normalize(b) },
          removed: changes.removed.filter((s) => s !== b.slug),
        }),
      remove: (slug) => {
        const { [slug]: _gone, ...saved } = changes.saved;
        commit({ saved, removed: liveMap.has(slug) ? [...new Set([...changes.removed, slug])] : changes.removed });
      },
      discard: () => commit(EMPTY),
    };
  }, [changes]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useBusinesses = () => useContext(Ctx);
