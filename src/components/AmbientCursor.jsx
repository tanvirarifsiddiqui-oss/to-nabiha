import { useEffect, useState } from 'react';

export default function AmbientCursor() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const updatePosition = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('pointermove', updatePosition, { passive: true });
    return () => window.removeEventListener('pointermove', updatePosition);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-50 hidden h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/12 blur-3xl md:block"
      style={{ left: position.x, top: position.y }}
    />
  );
}
