import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// 3D bee, coffee beans and scroll animation. Returns a cleanup function.
export function initScene() {
  const offs = [];
  const addEventListener = (type, fn, opts) => {
    window.addEventListener(type, fn, opts);
    offs.push(() => window.removeEventListener(type, fn, opts));
  };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  window.gsap = gsap; window.ScrollTrigger = ScrollTrigger;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pose = {x:.46, y:-.02, s:.85, b:1, spin:0};
function motion() {
  if (!window.gsap || !window.ScrollTrigger || !$('.showcase')) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  // menu cards travel sideways while the section stays put (wide, tall screens only)
  mm.add('(min-width: 1101px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
    const view = $('.view'), track = $('.track'), sec = $('.showcase');
    sec.classList.add('pinned');
    const dist = () => Math.max(0, track.scrollWidth - view.clientWidth);
    const tw = gsap.to(track, {x: () => -dist(), ease:'none',
      scrollTrigger:{trigger:sec, start:'top top', end:() => '+=' + dist(), pin:true, scrub:.6, invalidateOnRefresh:true}});
    const focus = e => { // keyboard: bring the focused card into view
      view.scrollLeft = 0;
      const c = e.target.closest('.card'), st = tw.scrollTrigger;
      if (c && c.matches(':focus-visible')) scrollTo(0, st.start + Math.min(dist(), c.offsetLeft));
    };
    track.addEventListener('focusin', focus);
    return () => { sec.classList.remove('pinned'); track.removeEventListener('focusin', focus); };
  });
  // the bee flies to a new spot for each section
  const spot = el => { const [x,y,s,b] = el.dataset[innerWidth <= 860 ? 'm' : 'bee'].split(',').map(Number); return {x,y,s,b}; };
  const stops = $$('[data-bee]');
  Object.assign(pose, spot(stops[0]));
  stops.forEach((el,i) => {
    const fly = () => gsap.to(pose, {...spot(el), spin: i * Math.PI * 2, duration: still ? 0 : 1.1, ease:'power2.inOut', overwrite:'auto'});
    ScrollTrigger.create({trigger:el, start:'top 55%', end:'bottom 55%', onEnter:fly, onEnterBack:fly, refreshPriority: el.id === 'menu' ? 1 : 0});
  });
  if (!still) {
    gsap.from('.hero .copy > *', {y:40, opacity:0, duration:.8, stagger:.12, ease:'power3.out'});
    gsap.from(pose, {x:1.6, spin:-Math.PI*2, duration:1.8, ease:'power3.out'});
    $$('.showhead, .trio article, #visit .two > *').forEach(el => gsap.from(el, {y:60, duration:.9, ease:'power3.out', scrollTrigger:{trigger:el, start:'top 90%'}}));
  }
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---- 3D bee cup ---- */
function start() {
  const canvas = $('#bee');
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 100);
  cam.position.set(0, .4, 11); cam.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xfff4dd, 0x8a5a2a, 2.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.8); sun.position.set(4, 6, 6); scene.add(sun);
  const mat = (color, o={}) => new THREE.MeshStandardMaterial({color, roughness:.35, ...o});
  const honey = mat(0xe89c22), dark = mat(0x2b130a), cream = mat(0xfff2d8), coffee = mat(0x7a3c12, {roughness:.15});
  const mesh = (g, m, p, x=0, y=0, z=0) => { const o = new THREE.Mesh(g, m); o.position.set(x,y,z); p.add(o); return o; };
  const bee = new THREE.Group(); scene.add(bee);
  // cup
  const pts = [[0,0],[.45,.02],[.75,.25],[.95,.65],[1.05,1.3],[1.08,1.5]].map(p => new THREE.Vector2(...p));
  mesh(new THREE.LatheGeometry(pts, 48), mat(0xe89c22, {side:THREE.DoubleSide}), bee);
  mesh(new THREE.TorusGeometry(1.08,.08,16,64), dark, bee, 0,1.5,0).rotation.x = Math.PI/2;
  mesh(new THREE.CircleGeometry(1.02,48), coffee, bee, 0,1.38,0).rotation.x = -Math.PI/2;
  mesh(new THREE.TorusGeometry(.42,.11,16,32,Math.PI*1.25), dark, bee, 1.05,.95,0).rotation.z = -Math.PI*.62;
  // striped tail, profile cut into bands
  const R = y => .86 * Math.sqrt(Math.max(0, 1 - Math.pow((y+.75)/.86, 2)));
  const cuts = [-1.61,-1.38,-1.12,-.86,-.6,-.34,-.08,.08];
  cuts.slice(0,-1).forEach((a,i) => {
    const b = cuts[i+1], prof = [];
    for (let k=0;k<=8;k++){ const y = a+(b-a)*k/8; prof.push(new THREE.Vector2(R(y), y)); }
    mesh(new THREE.LatheGeometry(prof, 48), i%2 ? honey : dark, bee);
  });
  mesh(new THREE.ConeGeometry(.22,.5,24), dark, bee, 0,-1.76,0).rotation.x = Math.PI;
  // antennae
  [-1,1].forEach(s => {
    const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(s*.3,1.38,0), new THREE.Vector3(s*.4,2.5,0), new THREE.Vector3(s*.9,2.4,0));
    mesh(new THREE.TubeGeometry(c,24,.055,8), dark, bee);
    mesh(new THREE.SphereGeometry(.13,16,16), dark, bee, s*.9,2.4,0);
  });
  // wings
  const wingMat = new THREE.MeshStandardMaterial({color:0xfff0c4, transparent:true, opacity:.55, side:THREE.DoubleSide, depthWrite:false});
  const wings = [-1,1].map(s => {
    const w = new THREE.Group(); w.position.set(s*.8,.45,-.35); bee.add(w);
    [[1.25,.6,.3,.35],[.85,.36,-.4,-.3]].forEach(([rx,ry,y,rot]) => {
      const g = new THREE.Group(); g.position.set(s*rx*.95, y, 0); g.rotation.z = s*rot; w.add(g);
      const curve = new THREE.EllipseCurve(0,0,rx,ry).getPoints(64).map(p => new THREE.Vector3(p.x,p.y,0));
      mesh(new THREE.CircleGeometry(1,48), wingMat, g).scale.set(rx,ry,1);
      mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curve,true),80,.045,8), honey, g);
    });
    return w;
  });
  // steam
  const steam = Array.from({length:14}, (_,i) => mesh(new THREE.SphereGeometry(.13,12,12), new THREE.MeshBasicMaterial({color:0xf2c987, transparent:true, depthWrite:false}), bee));
  const beanGeo = new THREE.SphereGeometry(1, 48, 36);
  const roast = new THREE.Color(0x6b3a1e), crease = new THREE.Color(0x1f0c04), tint = new THREE.Color();
  const pos = beanGeo.attributes.position, cols = [];
  for (let k = 0; k < pos.count; k++) {
    const x = pos.getX(k), y = pos.getY(k), z = pos.getZ(k);
    const g = z > 0 ? Math.exp(-Math.pow((x - .14*Math.sin(y*3.1)) / .1, 2)) * (1 - y*y*y*y) : 0;
    pos.setXYZ(k, x*.74, y, z > 0 ? z*.36 - g*.2 : z*.5);
    tint.copy(roast).lerp(crease, g); cols.push(tint.r, tint.g, tint.b);
  }
  beanGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  beanGeo.computeVertexNormals();
  const beanMat = mat(0xffffff, {vertexColors:true, roughness:.5});
  const swarm = new THREE.Group(); scene.add(swarm);
  const bits = Array.from({length:14}, () => {
    const o = mesh(beanGeo, beanMat, swarm);
    o.scale.setScalar(.2 + Math.random()*.08);
    o.position.set(innerWidth > 860 ? .4 + Math.random()*6 : (Math.random()-.5)*14, (Math.random()-.5)*9, -3-Math.random()*5);
    o.rotation.set(Math.random()*3, Math.random()*3, Math.random()*3);
    return o;
  });
  // coffee beans drifting down both edges while you scroll
  const rain = Array.from({length:12}, (_,i) => {
    const o = mesh(beanGeo, beanMat, scene);
    o.userData = {side: i%2 ? 1 : -1, inset: Math.random()*.08, y: Math.random(), speed: .5 + Math.random()*.7, size: .6 + Math.random()*.6};
    return o;
  });
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w/h; cam.updateProjectionMatrix();
  };
  addEventListener('resize', resize); resize();
  let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX/innerWidth-.5; my = e.clientY/innerHeight-.5; });
  const clock = new THREE.Clock();
  offs.push(() => { renderer.setAnimationLoop(null); renderer.dispose(); });
  renderer.setAnimationLoop(() => {
    const t = still ? 0 : clock.getElapsedTime();
    const half = Math.tan(THREE.MathUtils.degToRad(cam.fov/2)) * cam.position.z;
    bee.position.set(pose.x * half * cam.aspect, pose.y * half + Math.sin(t*1.8)*.12, 0);
    bee.scale.setScalar(Math.max(.001, pose.s * Math.min(1, half*cam.aspect / (innerWidth <= 860 ? 2.8 : 5.9))));
    bee.rotation.set(.2 + my*.3, -.25 + pose.spin + mx*.6 + Math.sin(t*.6)*.15, 0);
    swarm.scale.setScalar(1 + (1 - pose.b) * 2.5); swarm.visible = pose.b > .15; // beans only in the hero
    wings.forEach((w,j) => w.rotation.y = (j?-1:1) * (still ? .2 : Math.sin(t*16)*.35));
    steam.forEach((s,j) => {
      const u = (j/14 + t*.18) % 1;
      s.position.set(Math.sin(u*9 + (j%2)*3)*.2 + (j%2?.25:-.25), 1.55+u*1.7, 0);
      s.scale.setScalar(.4+u); s.material.opacity = .6*(1-u);
    });
    bits.forEach((o,j) => { o.rotation.y = t*.4 + j; o.position.y += still ? 0 : .004; if (o.position.y > 5) o.position.y = -5; });
    rain.forEach((o,i) => {
      const u = o.userData, small = innerWidth <= 860;
      const p = (u.y + (still ? 0 : scrollY / innerHeight * u.speed * .55 + t * .012)) % 1;
      o.position.set(u.side * (.965 - u.inset * (small ? .3 : 1)) * half * cam.aspect, half * (1.15 - p * 2.3), 0);
      const k = u.size * (small ? .36 : .75); o.visible = !small || i % 3 > 0; o.scale.setScalar(k * .24);
      o.rotation.set(p*5 + i, p*3, p*7 + i);
    });
    renderer.render(scene, cam);
  });
}


  // links to a section on this page glide there, so the bee and the cards can be seen moving
  const glide = e => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || a.target || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash.length < 2) return;
    const target = document.getElementById(url.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior: still ? 'auto' : 'smooth'});
  };
  document.addEventListener('click', glide, true);
  offs.push(() => document.removeEventListener('click', glide, true));

  const ctx = gsap.context(() => motion());
  try { start(); } catch (e) { $('#bee').hidden = true; }
  ScrollTrigger.refresh();
  return () => { ctx.revert(); offs.forEach(f => f()); };
}
