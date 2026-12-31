'use client';
import { useEffect, useRef, useState } from 'react';

export default function Slider({ children }) {
  const view = useRef(null);
  const [end, setEnd] = useState({ start: true, finish: false });
  const check = () => {
    const v = view.current;
    setEnd({ start: v.scrollLeft < 8, finish: v.scrollLeft > v.scrollWidth - v.clientWidth - 8 });
  };
  const step = d => view.current.scrollBy({ left: d * (view.current.querySelector('.card')?.offsetWidth + 22), behavior: 'smooth' });
  useEffect(() => {
    check();
    addEventListener('resize', check);
    return () => removeEventListener('resize', check);
  }, []);
  return (
    <div className="slide">
      <button className="nudge prev" aria-label="Previous menu card" disabled={end.start} onClick={() => step(-1)}>&#8249;</button>
      <button className="nudge next" aria-label="Next menu card" disabled={end.finish} onClick={() => step(1)}>&#8250;</button>
      <div className="view" ref={view} onScroll={check}><div className="track">{children}</div></div>
    </div>
  );
}
