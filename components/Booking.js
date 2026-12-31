'use client';
import { useState } from 'react';

export default function Booking({ whatsapp }) {
  const [msg, setMsg] = useState('');
  if (!whatsapp) return null;
  function send(e) {
    e.preventDefault();
    const f = e.target.elements;
    const n = f.nm.value.trim(), d = f.dt.value, t = f.tm.value;
    if (!n || !d || !t) return setMsg('Please fill in your name, date and time.');
    const text = `Table request: ${n}, ${d} at ${t}, guests: ${f.pp.value}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    setMsg('Press send in WhatsApp to finish your request.');
  }
  return (
    <form id="book" noValidate onSubmit={send}>
    <h3>Book a table</h3>
    <label htmlFor="nm">Name</label><input id="nm" required autoComplete="name" />
    <div className="pair"><div><label htmlFor="dt">Date</label><input id="dt" type="date" required /></div><div><label htmlFor="tm">Time</label><input id="tm" type="time" required /></div></div>
    <label htmlFor="pp">Guests</label><select id="pp" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6 or more</option></select>
    <button className="btn" type="submit">Request table</button>
    <p id="msg" role="status">{msg}</p>
  </form>
  );
}
