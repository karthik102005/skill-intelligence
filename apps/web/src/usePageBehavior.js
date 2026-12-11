import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function usePageBehavior(behavior, title) {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = title;
    const controller = new AbortController();
    const on = (el, type, handler, options) => {
      if (el) el.addEventListener(type, handler, { ...options, signal: controller.signal });
    };
    behavior({ on, navigate });
    return () => controller.abort();
  }, [behavior, title, navigate]);
}
