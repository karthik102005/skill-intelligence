import { useEffect, useRef, useState } from 'react';

export const KEYS = { courses: 'si.courses', path: 'si.path', targets: 'si.targets', progress: 'si.progress', quiz: 'si.quiz', profile: 'si.profile', assessment: 'si.assessment' };

export function readStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStored(key, value) {
  try {
    const raw = JSON.stringify(value);
    if (localStorage.getItem(key) !== raw) localStorage.setItem(key, raw);
  } catch {
    // Storage unavailable (private mode); keep in-memory state only.
  }
}

export function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => readStored(key, fallback));
  const fromOtherTab = useRef(new WeakSet());
  useEffect(() => {
    // Values loaded from another tab's save are already stored; writing them back could clobber a newer save.
    if (!(value && typeof value === 'object' && fromOtherTab.current.has(value))) writeStored(key, value);
  }, [key, value]);
  useEffect(() => {
    // Pick up saves from other open tabs so the next write builds on them.
    const onStorage = (e) => {
      if (e.key !== key && e.key !== null) return;
      const next = e.key === null ? fallback : readStored(key, fallback);
      if (next && typeof next === 'object') fromOtherTab.current.add(next);
      setValue(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return [value, setValue];
}

export function profileRole(fallback) {
  const profile = readStored(KEYS.profile, null);
  return profile && profile.role ? profile.role.replace(/\s*\(.*\)$/, '') : fallback;
}
