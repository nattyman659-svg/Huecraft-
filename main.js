const $ = id => document.getElementById(id);
if (!['#designs', '#design-'].some(h => location.hash.startsWith(h))) document.body.classList.add('on-home');
let designs = [], fonts = {}, order = [], found = [], shown = 0, current = 0;

const swatches = d => d.swatches || [['Background', d.colors[0]], ['Text', d.colors[1]], ['Accent', d.colors[2]]];
const ink = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return r * .299 + g * .587 + b * .114 > 140 ? '#000' : '#fff';
};
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch { return false; }
}

// shrink each 800px sample website to fit its card
const sizer = new ResizeObserver(list => list.forEach(({ target }) => {
  const thumb = target.closest('.thumb');
  if (!thumb) return;
  const site = thumb.firstChild, w = thumb.clientWidth;
  const s = Math.min(w / 800, thumb.clientHeight / Math.max(site.offsetHeight, 500));
  site.style.transform = `translateX(${(w - 800 * s) / 2}px) scale(${s})`;
}));

function loadMore() {
  const count = shown ? 5 : 10; // 10 at first, then 5 per click
  found.slice(shown, shown + count).forEach(i => {
    const d = designs[i], card = document.createElement('div');
    card.className = 'card';
    
    card.innerHTML = `<div class="thumb" inert><div></div></div><b></b><a href="#design-${i}"></a>`;
    
    renderDesign(d, fonts, card.querySelector('.thumb > div'));
    
    card.querySelector(':scope > b').textContent = d.name;
card.querySelectorAll('.d-nav b').forEach(b => b.textContent = d.name);
    card.querySelector('a').setAttribute('aria-label', 'Open ' + d.name);
    $('grid').append(card);
    sizer.observe(card.querySelector('.thumb'));
    sizer.observe(card.querySelector('.thumb > div'));
  });
  shown += count;
  $('more').hidden = shown >= found.length;
}

function search(q = '') {
  found = order.filter(i => (designs[i].name + ' ' + swatches(designs[i]).map(s => s[0]).join(' '))
    .toLowerCase().includes(q.toLowerCase()));
  sizer.disconnect();
  $('grid').innerHTML = found.length ? '' : '<p>No designs found.</p>';
  shown = 0;
  loadMore();
}

function open(i) {
  current = i;
  const d = designs[i], f = fonts[d.font];
  $('name').textContent = d.name;
  renderDesign(d, fonts, $('preview'));
  $('colors').innerHTML = '';
  swatches(d).forEach(([name, hex]) => {
    const card = document.createElement('div');
    card.className = 'color';
    card.style.background = hex;
    card.style.color = ink(hex);
    card.innerHTML = `<span>${name}</span><hr><button>${hex} · Copy</button>`;
    const b = card.querySelector('button');
    card.onclick = async () => {
      b.textContent = await copy(hex) ? 'Copied!' : hex;
      setTimeout(() => b.textContent = `${hex} · Copy`, 1500);
    };
    $('colors').append(card);
  });
  const [bg, text, accent, on] = d.colors;
  $('code').textContent = `:root {\n  --bg: ${bg};\n  --text: ${text};\n  --accent: ${accent};\n  --on-accent: ${on};\n  --title-font: '${f.title}', sans-serif;\n  --body-font: '${f.body}', sans-serif;\n}`;
  $('copy').textContent = 'Copy CSS';
}

function step(n) {
  const at = order.indexOf(current);
  location.hash = 'design-' + order[(at + n + order.length) % order.length];
}

function route() {
  const h = location.hash.slice(1);
  const i = h.startsWith('design-') ? Number(h.slice(7)) : -1;
  $('home').hidden = h === 'designs' || !!designs[i];
  $('designs').hidden = h !== 'designs';
  $('detail').hidden = !designs[i];
  document.body.classList.toggle('on-home', !$('home').hidden);
  if (designs[i]) open(i);
  scrollTo(0, 0);
}

$('more').onclick = loadMore;
$('search').oninput = e => search(e.target.value);
$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);
$('copy').onclick = async () => {
  $('copy').textContent = await copy($('code').textContent) ? 'Copied!' : 'Select the code and copy it';
};
addEventListener('hashchange', route);

Promise.all(['designs.json', 'fonts.json'].map(f => fetch(f).then(r => r.json()))).then(([d, f]) => {
  designs = d; fonts = f;
  // designs made from your videos come first
  order = d.map((_, i) => i).sort((a, b) => !!d[b].swatches - !!d[a].swatches);
  search();
  route();
}).catch(() => { $('home').querySelector('p').textContent = 'Open this page with Live Server to load the designs.'; });
