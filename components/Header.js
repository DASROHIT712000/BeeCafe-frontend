'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export const MAP = 'https://www.google.com/maps/place/Bee+Cafe/@22.6403683,88.420349,14z/data=!4m10!1m2!2m1!1sBee+Cafe+Landmark+Tower+Dum+Dum+Kolkata!3m6!1s0x39f89f79e7de488b:0x24b0bd44d9399447!8m2!3d22.6595529!4d88.4408141!15sCidCZWUgQ2FmZSBMYW5kbWFyayBUb3dlciBEdW0gRHVtIEtvbGthdGFaKSInYmVlIGNhZmUgbGFuZG1hcsggZHVtIGR1bSBrb2xrYXRhkgEEY2FmZeABAA!16s%2Fg%2F11zzps597r?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D';

export default function Header({ home = false }) {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState('');
  useEffect(() => {
    if (!home) return;
    const spy = () => {
      let cur = '';
      for (const id of ['menu', 'story', 'visit', 'contact'])
        if (document.getElementById(id)?.getBoundingClientRect().top < innerHeight * 0.4) cur = id;
      setHere(cur);
    };
    addEventListener('scroll', spy, { passive: true });
    return () => removeEventListener('scroll', spy);
  }, [home]);
  const link = (id, text, href) => (
    <Link href={href} className={here === id ? 'here' : ''} onClick={() => setOpen(false)}>{text}</Link>
  );
  return (
    <header className="nav"><div className="bar">
      <Link href="/" className="brand"><span><img src="/assets/logo-mark.png" alt="" /></span>Bee Cafe</Link>
      <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}><span></span><span></span><span></span></button>
      <nav className={open ? 'open' : ''}>
        {link('menu', 'Menu', home ? '#menu' : '/menu')}
        {link('story', 'Our cafe', '/#story')}
        {link('visit', 'Visit', '/#visit')}
        {link('contact', 'Contact', '/#contact')}
        <a href={MAP} target="_blank" rel="noopener" className="btn">Get directions</a>
      </nav>
    </div></header>
  );
}
