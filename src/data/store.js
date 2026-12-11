import { useEffect, useState } from 'react';

export const KEYS = { courses: 'si.courses', path: 'si.path', targets: 'si.targets', progress: 'si.progress', quiz: 'si.quiz' };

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
  useEffect(() => writeStored(key, value), [key, value]);
  useEffect(() => {
    // Pick up saves from other open tabs so the next write builds on them.
    const onStorage = (e) => {
      if (e.key === key) setValue(readStored(key, fallback));
      else if (e.key === null) setValue(fallback);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return [value, setValue];
}
