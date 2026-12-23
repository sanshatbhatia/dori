import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {MannequinStage} from '../src/components/MannequinStage';
import {GARMENTS, getDefaults} from '../src/data/garments';
import type {SelectionState} from '../src/types';
import outfit from './media/outfit.webp';
import {bag, door, fabric, machine, openDoor, sceneDefs, seam, tassel} from './scenes';

const $ = <T extends Element = HTMLElement>(q: string) => document.querySelector(q) as T;
const all = <T extends Element = HTMLElement>(q: string) => [...document.querySelectorAll(q)] as T[];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => ((x = clamp(x)), x * x * (3 - 2 * x));

/* ---------- the outfit: five cords, one per part ---------- */
const CATS = GARMENTS.lehenga.cats;
// x and length for desktop, then for phones
const PULLS = [
  {id: 'neckline', name: 'Neckline', at: [16, 13, 11, 9]},
  {id: 'sleeves', name: 'Sleeves', at: [30, 3, 30, 4]},
  {id: 'blouseBack', name: 'Back', at: [74, 4, 70, 4]},
  {id: 'dupattaDrape', name: 'Drape', at: [90, 17, 89, 9]},
  {id: 'skirt', name: 'Skirt', at: [5, 42, 50, 0]},
];
// a halter needs a sleeveless blouse, so it stays in the app where that rule is explained
const optsOf = (id: string) => CATS.find((c) => c.id === id)!.opts.filter((o) => o.id !== 'halter');
const nameOf = (sel: SelectionState, id: string) => optsOf(id).find((o) => o.id === sel[id])!.name;

let pull: (id: string) => void = () => {};
let touched = false;

function Figure() {
  const [sel, setSel] = useState<SelectionState>({...getDefaults(), neckline: 'sweetheart', skirt: 'circular', dupattaDrape: 'aroundBody'});
  const [back, setBack] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  pull = (id) => {
    const o = optsOf(id);
    setBack(id === 'blouseBack');
    setSel((s) => ({...s, [id]: o[(o.findIndex((x) => x.id === s[id]) + 1) % o.length].id}));
  };

  // the Studio stage brings its own buttons and white ground; the page shows only the figure
  useLayoutEffect(() => {
    const svg = host.current?.querySelector<SVGSVGElement>('#mannequin-stage svg');
    if (!svg) return;
    svg.setAttribute('viewBox', '-50 20 560 780');
    svg.setAttribute('class', 'fig');
    svg.removeAttribute('style');
    if (!calm) svg.animate([{opacity: 0.25}, {opacity: 1}], {duration: 420, easing: 'ease-out'});
  }, [sel, back]);

  useEffect(() => {
    PULLS.forEach((p) => ($(`#c-${p.id} i`).textContent = nameOf(sel, p.id)));
    $('#spec').replaceChildren(
      ...['neckline', 'sleeves', 'blouseBack', 'skirt', 'dupattaDrape'].map((id) => {
        const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = PULLS.find((p) => p.id === id)!.name;
        dd.textContent = nameOf(sel, id);
        row.append(dt, dd);
        return row;
      }),
    );
    if (back) return;
    const t = setTimeout(() => host.current && snapshot(host.current.querySelector<SVGSVGElement>('svg.fig')!), 700);
    return () => clearTimeout(t);
  }, [sel, back]);

  return (
    <div className="host" ref={host}>
      <MannequinStage currentGarment="lehenga" selection={sel} activeCategory={CATS[0]} viewMode={back ? 'back' : 'front'} onSetViewMode={() => {}} armPose="stretched" beltLatkan="light" loadingSlot="" />
    </div>
  );
}

/** Carries the visitor's own outfit into the later pictures */
const files = new Map<string, Promise<string>>();
const inline = (href: string) => {
  if (!files.has(href))
    files.set(href, fetch(href).then((r) => r.blob()).then((b) => new Promise((ok) => {
      const f = new FileReader();
      f.onload = () => ok(f.result as string);
      f.readAsDataURL(b);
    })));
  return files.get(href)!;
};
let shot = 0;
async function snapshot(svg: SVGSVGElement) {
  const mine = ++shot;
  try {
    const c = svg.cloneNode(true) as SVGSVGElement;
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    c.setAttribute('width', '1008');
    c.setAttribute('height', '1404');
    c.removeAttribute('class');
    for (const i of c.querySelectorAll('image')) i.setAttribute('href', await inline(i.getAttribute('href')!));
    const im = new Image(), src = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(c)], {type: 'image/svg+xml'}));
    im.src = src;
    await im.decode();
    const k = document.createElement('canvas');
    k.width = 1008;
    k.height = 1404;
    k.getContext('2d')!.drawImage(im, 0, 0);
    URL.revokeObjectURL(src);
    const url = k.toDataURL('image/webp', 0.9);
    if (mine === shot) showMine(url);
  } catch {
    /* the ready-made picture stays */
  }
}
const showMine = (url: string) => {
  all<HTMLImageElement>('img.mine').forEach((i) => (i.src = url));
  $('.arrive .worn')?.setAttribute('href', url);
};

/* ---------- pictures ---------- */
$('.pickup svg').innerHTML = `${sceneDefs}<g transform="translate(-230 0)">${fabric()}</g><g transform="translate(190 0)">${bag()}</g>`;
$('.shop svg').innerHTML = `${seam()}${machine()}`;
$('.arrive svg').innerHTML = `${door('home')}<image class="worn" href="${outfit}" x="-262" y="-706" width="524" height="730"/>`;
$('.measure svg').innerHTML = `<g fill="none" stroke="#D9BC6E" stroke-width="7" stroke-linecap="round"><path class="tape" d="M205 137 Q280 118 355 137"/><path class="tape" d="M232 243 Q280 258 328 243"/><path class="tape" d="M506 246 V742"/></g><g stroke="#174D33" stroke-width="1.5"><path d="M205 137 H92 M232 246 H60 M490 246 H522 M490 742 H522"/></g><text x="86" y="142" text-anchor="end">Shoulder</text><text x="54" y="251" text-anchor="end">Waist</text><text x="520" y="500">Length</text>`;
showMine(outfit);

/* ---------- cords ---------- */
$('#cords').innerHTML = PULLS.map((p) => `<button type="button" class="cord" id="c-${p.id}" style="--x:${p.at[0]}%"><span class="line"></span><span class="pull"><svg viewBox="-25 0 50 100" aria-hidden="true">${tassel()}</svg><b>${p.name}</b><i></i></span></button>`).join('');
const hang = () => {
  const small = innerWidth <= 1000, h = $('.stage').clientHeight;
  PULLS.forEach((p) => {
    const el = $(`#c-${p.id}`);
    el.style.setProperty('--x', p.at[small ? 2 : 0] + '%');
    el.style.setProperty('--h', Math.round((h * p.at[small ? 3 : 1]) / 100 + (small ? 20 : 60)) + 'px');
  });
};
const swing = (el: Element, a: number) =>
  !calm && el.animate([0, a, -a * 0.7, a * 0.45, -a * 0.25, a * 0.1, 0].map((r) => ({transform: `rotate(${r}deg)`})), {duration: 2200, easing: 'ease-in-out'});
const tug = (el: HTMLElement, from: number) => {
  if (calm) return;
  const h = parseFloat(getComputedStyle(el).getPropertyValue('--h')) + 100;
  const o = {duration: 620, easing: 'cubic-bezier(.3,1.7,.5,1)'};
  el.querySelector('.pull')!.animate([{transform: `translateY(${from}px)`}, {transform: 'none'}], o);
  el.querySelector('.line')!.animate([{transform: `scaleY(${1 + from / h})`}, {transform: 'none'}], o);
  swing(el, 5);
};
PULLS.forEach((p) => {
  const el = $(`#c-${p.id}`), grip = el.querySelector<HTMLElement>('.pull')!, line = el.querySelector<HTMLElement>('.line')!;
  let y0: number | null = null, d = 0;
  grip.addEventListener('pointerdown', (e) => {
    touched = true;
    y0 = e.clientY;
    d = 0;
  });
  addEventListener('pointermove', (e) => {
    if (y0 === null) return;
    d = Math.max(0, Math.min(70, e.clientY - y0));
    grip.style.transform = `translateY(${d}px)`;
    line.style.transform = `scaleY(${1 + d / (parseFloat(getComputedStyle(el).getPropertyValue('--h')) + 100)})`;
  });
  const drop = () => {
    y0 = null;
    grip.style.transform = line.style.transform = '';
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  el.addEventListener('click', () => {
    touched = true;
    $('#hint').style.display = 'none';
    tug(el, Math.max(d, 26));
    pull(p.id);
    setTimeout(() => ($('#live').textContent = `${p.name}: ${el.querySelector('i')!.textContent}`), 60);
  });
});
hang();
createRoot($('#figure')).render(<Figure />);
if (!calm) {
  PULLS.forEach((p, i) => setTimeout(() => swing($(`#c-${p.id}`), 7), 200 + i * 130));
  // shows what the cords do until someone takes over
  const order = ['sleeves', 'skirt', 'dupattaDrape', 'neckline'];
  let i = 0;
  const demo = setInterval(() => {
    if (touched) return clearInterval(demo);
    if (scrollY > innerHeight * 0.6 || document.hidden) return;
    const id = order[i++ % order.length];
    tug($(`#c-${id}`), 34);
    pull(id);
  }, 3400);
}
$('#copy').addEventListener('click', async () => {
  const text = 'My Dori design\n' + all('#spec div').map((r) => `${r.children[0].textContent}: ${r.children[1].textContent}`).join('\n');
  let ok = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    ok = false;
  }
  $('#copy').textContent = ok ? 'Copied' : 'Copying is blocked here';
  setTimeout(() => ($('#copy').textContent = 'Copy my design'), 2000);
});

/* ---------- the thread ---------- */
const N = 260;
const knot = Array.from({length: N}, (_, i) => {
  const u = (i / (N - 1)) * Math.PI * 2;
  return [800 + 540 * Math.sin(3 * u + 0.4) * Math.cos(0.7 * u) + 130 * Math.sin(11 * u), 440 + 270 * Math.sin(4 * u + 1) + 95 * Math.cos(9 * u)];
});
const thread = $<SVGPathElement>('#thread path');
let len = 0, top0 = 0, bottom0 = 0;
/** weaves from picture to picture down the page */
const lay = () => {
  hang();
  const main = $('main').getBoundingClientRect(), w = main.width;
  const how = $('#how').getBoundingClientRect();
  top0 = how.top - main.top;
  const pts: number[][] = [[w * 0.5, top0]];
  all('.step, .arrive').forEach((s) => {
    const r = s.getBoundingClientRect(), a = s.querySelector('.art')!.getBoundingClientRect();
    const mid = [a.left + a.width / 2, a.top - main.top + a.height * 0.5];
    const c = s.querySelector('.copy')!.getBoundingClientRect();
    // on phones the words sit above or under the picture, so the thread passes beside them
    const beside = innerWidth <= 1000 ? [[w - 9, c.top - main.top], [w - 9, c.bottom - main.top]] : [];
    if (s.className === 'arrive') pts.push(...beside, mid);
    else pts.push(mid, ...(beside.length ? beside : [[w * 0.5, r.bottom - main.top]]));
  });
  bottom0 = pts[pts.length - 1][1];
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], k = (y1 - y0) * 0.5;
    d += `C${f(x0)} ${f(y0 + k)} ${f(x1)} ${f(y1 - k)} ${f(x1)} ${f(y1)}`;
  }
  thread.setAttribute('d', d);
  $('#thread').setAttribute('height', String(main.height));
  len = thread.getTotalLength();
  thread.style.strokeDasharray = String(len);
  draw();
};
const wheel = $<SVGGElement>('.shop .wheel'), needle = $<SVGGElement>('.shop .needle');
const tapes = all<SVGPathElement>('.tape').map((p) => ({p, l: p.getTotalLength()}));
/** how far an element has travelled up the screen: 0 as it enters, 1 as it leaves */
const across = (el: Element) => {
  const r = el.getBoundingClientRect();
  return clamp((innerHeight - r.top) / (innerHeight + r.height));
};
function draw() {
  const y = scrollY + innerHeight * 0.62 - ($('main').offsetTop + top0);
  thread.style.strokeDashoffset = String(calm ? 0 : len * (1 - clamp(y / (bottom0 - top0))));
  const kr = $('.knot').getBoundingClientRect(), t = calm ? 1 : clamp(-kr.top / (kr.height - innerHeight || 1));
  const undo = smooth((t - 0.42) / 0.36);
  const pts = knot.map(([x, yy], i) => [x + ((i / (N - 1)) * 1700 - 50 - x) * undo, yy + (560 - yy) * undo]);
  $('.pin path').setAttribute('d', 'M' + pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L'));
  all('.k1 span').forEach((s, i) => (s.style.opacity = String(clamp((t - 0.02 - i * 0.09) / 0.07 + (i ? 0 : 1)) * (1 - smooth((t - 0.42) / 0.14)))));
  $('.k2').style.opacity = String(smooth((t - 0.62) / 0.16));
  openDoor($('.arrive'), calm ? 1 : smooth((across($('.arrive .art')) - 0.3) / 0.24));
  const worn = $('.arrive .worn');
  worn.style.opacity = String(calm ? 1 : smooth((across($('.arrive .art')) - 0.4) / 0.1));
  const sew = across($('.shop')) * 900;
  if (!calm) {
    wheel.style.transform = `rotate(${sew}deg)`;
    needle.style.transform = `translateY(${Math.sin(sew / 9) * 9}px)`;
  }
  const m = calm ? 1 : smooth((across($('.measure')) - 0.25) / 0.28);
  tapes.forEach(({p, l}) => {
    p.style.strokeDasharray = String(l + 1);
    p.style.strokeDashoffset = String((l + 1) * (1 - m));
  });
}
let due = 0;
addEventListener('scroll', () => (due ||= requestAnimationFrame(() => ((due = 0), draw()))), {passive: true});
new ResizeObserver(lay).observe($('main'));
addEventListener('resize', lay);
lay();
