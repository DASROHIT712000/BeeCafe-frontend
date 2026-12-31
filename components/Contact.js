const show = n => `+${n.slice(0, -10)} ${n.slice(-10, -5)} ${n.slice(-5)}`.replace('+ ', '+');

const Call = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
);
const Chat = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.800 13.500L3 21l4.600-1.200A9 9 0 1 0 12 3z" /><path d="M8.500 10h7M8.500 14h4.500" /></svg>
);

export default function Contact({ phone, whatsapp }) {
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent('Hi Bee Cafe!')}`;
  return (
    <section id="contact" data-bee="0.9,1.7,0,0" data-m="0,1.7,0,0">
      <div className="box">
        <h2>Contact us</h2>
        <p>Want to order, book a table or ask something? Call us or send a message.</p>
        <div className="acts">
          {phone ? <a className="act call" href={`tel:+${phone}`}><Call />Call now</a> : <span className="act call off"><Call />Call now</span>}
          {whatsapp ? <a className="act chat" href={wa} target="_blank" rel="noopener"><Chat />WhatsApp</a> : <span className="act chat off"><Chat />WhatsApp</span>}
        </div>
        {/* <p className="num">{phone || whatsapp ? show(phone || whatsapp) : 'Phone number coming soon'}</p> */}
      </div>
    </section>
  );
}
