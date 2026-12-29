const $ = id => document.getElementById(id);
let designs = [], fonts = {};

const swatches = d => d.swatches || [['Background', d.colors[0]], ['Text', d.colors[1]], ['Accent', d.colors[2]]];
const ink = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return r * .299 + g * .587 + b * .114 > 140 ? '#000' : '#fff';
};

function open(d) {
  renderDesign(d, fonts, $('preview'));
  $('name').textContent = d.name;
  $('colors').innerHTML = '';
  swatches(d).forEach(([name, hex], i) => {
    const b = document.createElement('button');
    b.textContent = `${name} ${hex}`;
    b.style.background = hex;
    b.style.color = ink(hex);
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(hex); b.textContent = `${name} copied`; }
      catch { b.textContent = `${name} ${hex}`; }
    };
    $('colors').append(b);
  });
  const [bg, text, accent, on] = d.colors, f = fonts[d.font];
  $('code').textContent = `:root {\n  --bg: ${bg};\n  --text: ${text};\n  --accent: ${accent};\n  --on-accent: ${on};\n  --title-font: '${f.title}', sans-serif;\n  --body-font: '${f.body}', sans-serif;\n}`;
  $('copy').textContent = 'Copy CSS';
}

function list(q = '') {
  $('grid').innerHTML = '';
  designs.forEach((d, i) => {
    const words = (d.name + ' ' + swatches(d).map(s => s[0]).join(' ')).toLowerCase();
    if (!words.includes(q.toLowerCase())) return;
    const card = document.createElement('button');
    card.className = 'card';
    card.innerHTML = `<span>${d.colors.slice(0, 3).map(c => `<i style="background:${c}"></i>`).join('')}</span><b>${d.name}</b>`;
    card.onclick = () => location.hash = 'design-' + i;
    $('grid').append(card);
  });
}

function route() {
  const h = location.hash.slice(1);
  const d = h.startsWith('design-') && designs[h.slice(7)];
  $('welcome').hidden = !!h;
  $('designs').hidden = h !== 'designs';
  $('detail').hidden = !d;
  if (d) open(d);
  scrollTo(0, 0);
}

$('search').oninput = e => list(e.target.value);
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('code').textContent); $('copy').textContent = 'Copied'; }
  catch { $('copy').textContent = 'Select the code and copy it'; }
};
addEventListener('hashchange', route);

Promise.all(['designs.json', 'fonts.json'].map(f => fetch(f).then(r => r.json()))).then(([d, f]) => {
  designs = d; fonts = f; list(); route();
}).catch(() => { $('welcome').querySelector('p').textContent = 'Open this page with Live Server to load the designs.'; });
