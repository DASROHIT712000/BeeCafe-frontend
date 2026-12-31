import Header from '../components/Header';
import Footer from '../components/Footer';
import Scene from '../components/Scene';
import Slider from '../components/Slider';
import Booking from '../components/Booking';
import Contact from '../components/Contact';
import { getSite } from '../lib/data';

export default function Home() {
  const { categories, settings } = getSite();
  return (
    <>
      <Header home />
      <main>
<div className="scene" aria-hidden="true"><canvas id="bee"></canvas></div>
<section className="panel hero" id="home" data-bee="0.46,-0.02,0.85,1" data-m="0,0.34,0.6,1"><div className="copy">
  <p className="kicker">Bee Cafe, Landmark Tower, Dum Dum</p>
  <h1>Come buzz<br />around a good cup</h1>
  <p>Your neighbourhood stop for cold coffee, mojitos, pizza and momos.</p>
  <p className="row"><a className="btn" href="#menu">What's on the menu</a><a className="btn ghost" href="#visit">Find us</a></p>
</div></section>

<section className="showcase" id="menu" data-bee="0.9,1.6,0,0" data-m="0.6,1.6,0,0">
  <div className="showhead"><h2>What's cooking at Bee Cafe</h2><a className="btn" href="/menu">Open the full menu book</a></div>
  <Slider>
    {categories.map((c, i) => (
      <a className="card" href={`/menu#p${i + 1}`} key={c.id}>
        <img className={c.image || c.items.some(x => x.image) ? undefined : 'mark'} src={c.image || c.items.find(x => x.image)?.image || '/assets/logo-mark.png'} alt="" />
        <div><h3>{c.name}</h3><p>{c.desc}</p><span><b>From ₹{Math.min(...c.items.map(x => x.price))}</b><u>See page</u></span></div>
      </a>
    ))}
  </Slider>
</section>

<section id="story" data-bee="0.9,1.7,0,0" data-m="0,1.7,0,0"><div className="wrap"><h2>Our cafe</h2><div className="trio"><article className="a"><div className="ph"><img src="/assets/img/front-cafe.jpg" alt="Bee Cafe entrance with its lit sign" /></div><h3>Look for the glowing sign</h3><p>Ground floor of Landmark Tower, with a little bee lit up on either side of our name.</p></article><article className="b"><div className="ph"><img src="/assets/img/mojito.jpg" alt="Orange lemonade mojito with mint" /></div><h3>From the house of Bee Cafe</h3><p>Our Orange Lemonade Mojito is tall, iced and full of mint. Ask for it at the counter.</p></article><article className="c"><div className="ph"><img src="/assets/img/seating.jpg" alt="Wooden tables and black chairs" /></div><h3>Pull up a chair</h3><p>Wooden tables, warm hanging lamps and coffee posters. Come with friends and share a pizza.</p></article></div></div></section>

<section className="band" id="visit" data-bee="0.9,1.7,0,0" data-m="0,1.7,0,0"><div className="wrap two">
  <div><h2>See you at the counter</h2><p className="addr">Bee Cafe, Landmark Tower<br />Dum Dum, Kolkata</p>
    <p className="row"><a className="btn" href="https://www.google.com/maps/search/?api=1&amp;query=Bee+Cafe+Landmark+Tower+Dum+Dum+Kolkata" target="_blank" rel="noopener">Open in Google Maps</a></p>
    <Booking whatsapp={settings.bookingForm ? settings.whatsapp : ''} />
  </div>
  <img className="front" src="/assets/img/counter.jpg" alt="The counter at Bee Cafe" />
</div></section>
  <Contact phone={settings.phone} whatsapp={settings.whatsapp} />
</main>
      <Footer />
      <Scene />
    </>
  );
}
