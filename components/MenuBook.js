"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

function Sheet({ cat, no }) {
  const pics = cat.items.filter((i) => i.image).slice(0, 3);
  return (
    <div className="sheet">
      <h2>{cat.name}</h2>
      {!pics.length && cat.image && (
        <img className="banner" src={cat.image} alt={cat.name} />
      )}
      {pics.length > 0 && (
        <div className={cat.items.length > 6 ? "pics long" : "pics"}>
          {pics.map((i) => (
            <img key={i.id} src={i.image} alt={i.name} />
          ))}
        </div>
      )}
      <ul>
        {cat.items.map((i) => (
          <li key={i.id}>
            <div className="line">
              <i
                className={i.veg ? "v" : "n"}
                role="img"
                aria-label={i.veg ? "Veg" : "Non-veg"}
              ></i>
              <span>{i.name}</span>
              <em></em>
              <b>₹{i.price}</b>
            </div>
            {i.note && <small>{i.note}</small>}
          </li>
        ))}
      </ul>
      <footer>{no}</footer>
    </div>
  );
}

const Cover = ({ back }) => (
  <div className="cover">
    <img src="/assets/logo-mark.png" alt="" />
    <h2>{back ? "See you soon" : "Bee Cafe"}</h2>
    {!back && <p>Menu</p>}
    <small>{back ? "Landmark Tower, Dum Dum" : "Dum Dum, Kolkata"}</small>
    {back && <p className="again">Tap to close the menu</p>}
  </div>
);

export default function MenuBook({ cats }) {
  const pages = [
    <Cover key="front" />,
    ...cats.map((c, i) => <Sheet key={c.id} cat={c} no={i + 1} />),
    <Cover key="back" back />,
  ];
  const [per, setPer] = useState(2); // pages on each leaf
  const [at, setAt] = useState(0); // leaves turned
  const start = useRef(null),
    marks = useRef(null),
    wrap = useRef(null);
  const leaves = Math.ceil(pages.length / per);
  const max = per === 2 ? leaves : leaves - 1;
  const go = (n) => setAt(Math.max(0, Math.min(max, n)));
  const forward = () => setAt((a) => (a >= max ? 0 : a + 1)); // after the last page, back to the cover
  const back = () => setAt((a) => Math.max(0, a - 1));
  const leafFor = (page) => (per === 2 ? Math.ceil(page / 2) : page);

  useEffect(() => {
    const narrow = matchMedia("(max-width:860px)");
    const size = () => {
      const p = narrow.matches ? 1 : 2;
      const m = location.hash.match(/^#p(\d+)$/); // page picked on the home page
      setPer(p);
      setAt(m ? (p === 2 ? Math.ceil(m[1] / 2) : +m[1]) : 0);
    };
    size();
    narrow.addEventListener("change", size);
    let anim;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      anim = gsap.context(() =>
        gsap.from(wrap.current, {
          y: 80,
          rotateX: 18,
          duration: 1,
          ease: "power3.out",
        }),
      );
    return () => {
      narrow.removeEventListener("change", size);
      anim?.revert();
    };
  }, []);

  useEffect(() => {
    const key = (e) => {
      if (e.key === "ArrowRight") forward();
      if (e.key === "ArrowLeft") back();
    };
    const swipe = (point) => {
      if (!start.current) return;
      const dx = point.clientX - start.current.x,
        dy = point.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy))
        dx < 0 ? forward() : back();
    };
    const up = (e) => {
      if (e.pointerType !== "touch") swipe(e);
    };
    const lift = (e) => swipe(e.changedTouches[0]);
    addEventListener("keydown", key);
    addEventListener("pointerup", up);
    addEventListener("touchend", lift);
    return () => {
      removeEventListener("keydown", key);
      removeEventListener("pointerup", up);
      removeEventListener("touchend", lift);
    };
  });

  const open = per === 2 ? [2 * at - 1, 2 * at] : [at];
  useEffect(() => {
    const m = marks.current,
      on = m.querySelector(".on");
    if (on)
      m.scrollTo({
        left: on.offsetLeft - m.offsetLeft - 16,
        behavior: "smooth",
      });
  }, [at]);

  const atEnd = at === max;
  return (
    <main className="table">
      <h1>Our menu</h1>
      <div className="marks" ref={marks}>
        {cats.map((c, i) => (
          <button
            key={c.id}
            className={open.includes(i + 1) ? "on" : ""}
            onClick={() => go(leafFor(i + 1))}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="bookwrap" ref={wrap}>
        <div
          className={`book${per === 2 && at === 0 ? " closed" : ""}${per === 2 && at === leaves ? " ended" : ""}`}
          onPointerDown={(e) => {
            if (e.pointerType !== "touch")
              start.current = { x: e.clientX, y: e.clientY };
          }}
          onTouchStart={(e) =>
            (start.current =
              e.touches.length === 1
                ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
                : null)
          }
          onClick={(e) => {
            if (atEnd && e.target.closest(".cover")) setAt(0);
          }}
        >
          {Array.from({ length: leaves }, (_, i) => (
            <div
              key={`${per}-${i}`}
              className={i < at ? "leaf turned" : "leaf"}
              style={{ zIndex: i < at ? i : leaves - i }}
            >
              <div className="face front" inert={i !== at}>
                {pages[i * per]}
              </div>
              {per === 2 && (
                <div className="face rear" inert={i !== at - 1}>
                  {pages[i * 2 + 1]}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="turn">
        <button
          className="arrow"
          aria-label="Previous page"
          disabled={at === 0}
          onClick={back}
        >
          &#8592;
        </button>
        <span aria-live="polite">
          {at + 1} / {max + 1}
        </span>
        <button
          className="arrow"
          aria-label={
            atEnd ? "Close the book and go to the cover" : "Next page"
          }
          onClick={forward}
        >
          {atEnd ? "↺" : "→"}
        </button>
      </div>
      <p className="hint">Swipe, tap an arrow or pick a section.</p>
    </main>
  );
}
