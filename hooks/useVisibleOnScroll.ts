import { useEffect, useRef, useState } from "react";

let sharedObserver: IntersectionObserver | null = null;
const callbacks = new Map<Element, (visible: boolean) => void>();

function getSharedObserver() {
  if (typeof window === "undefined") return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const cb = callbacks.get(entry.target);
          if (cb) cb(entry.isIntersecting);
        });
      },
      { threshold: 0.12 }
    );
  }
  return sharedObserver;
}

export function useVisibleOnScroll() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = getSharedObserver();
    if (!observer) return;

    callbacks.set(el, (isVisible) => {
      if (isVisible) {
        setVisible(true);
        callbacks.delete(el);
        observer.unobserve(el);
      }
    });

    observer.observe(el);

    return () => {
      callbacks.delete(el);
      observer.unobserve(el);
    };
  }, []);

  return { ref, visible };
}
