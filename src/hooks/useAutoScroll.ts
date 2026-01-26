import { useRef, useEffect } from 'react';

export function useAutoScroll<T extends HTMLElement>(
  dependency: unknown[]
): React.RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependency);

  return ref;
}
