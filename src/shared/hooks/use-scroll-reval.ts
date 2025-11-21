import { useCallback, useEffect, useRef } from 'react';

interface ScrollRevalOptions {
  delay?: number;
  relative?: boolean;
  root?: Element | null;
  rootMargin?: string;
  threshold?: number;
  once?: boolean;
}

export default function useScrollReval({
  delay = 0,
  relative = false,
  root = null,
  rootMargin = '0px 0px 80px 0px',
  threshold = 0,
  once = true,
}: ScrollRevalOptions = {}) {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  const createObserver = () => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            setTimeout(() => {
              el?.classList.add('reval-visible');
            }, delay);

            if (once) observerRef.current?.unobserve(el);
          } else {
            if (!once) el?.classList.remove('reval-visible');
          }
        });
      },
      { root, threshold, rootMargin },
    );
  };

  const getObserver = (): IntersectionObserver => {
    if (!observerRef.current) {
      createObserver();
    }
    return observerRef.current!;
  };

  return useCallback((node: HTMLElement | null) => {
    if (!node) return;

    const _class = relative ? 'relative-reval' : 'reval';
    node.classList.add(_class);

    getObserver().observe(node);
  }, []);
}
