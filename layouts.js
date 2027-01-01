const BTN = t => `<button class="d-btn">${t}</button>`;
const NAV = '<nav class="d-nav"><b>MyBrand</b>' + BTN('Contact') + '</nav>';
const TITLE = '<h2>Make ideas real</h2><p>A short line that explains what you offer.</p>';
const BOXES = '<div class="d-boxes"><i></i><i></i><i></i></div>';

const LAYOUTS = {
  center: NAV + `<div class="d-main">${TITLE}${BTN('Get started')}</div>${BOXES}`,
  split:  NAV + `<div class="d-main d-two"><div>${TITLE}${BTN('See work')}</div><div class="d-shape"></div></div>`,
  poster: NAV + `<div class="d-main">${TITLE}<span class="d-badge">Join us</span></div>`,
  cards:  NAV + `<div class="d-main">${TITLE}</div>${BOXES}`,
  side:   `<div class="d-side">${NAV}<div class="d-main">${TITLE}${BTN('Read more')}</div></div>`
};

// design = one item of designs.json, fonts = fonts.json, box = an element
function renderDesign(design, fonts, box) {
  const f = fonts[design.font];
  const id = 'font-' + design.font;
  if (!document.getElementById(id)) {
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' +
      f.title.replaceAll(' ', '+') + '&family=' + f.body.replaceAll(' ', '+') + '&display=swap';
    document.head.append(link);
  }
  box.className = `design ${design.layout} ${design.animation}`;
  const [bg, text, accent, onAccent] = design.colors;
  Object.entries({ bg, text, accent, on: onAccent }).forEach(([k, v]) => box.style.setProperty('--' + k, v));
  box.style.setProperty('--title', `'${f.title}'`);
  box.style.setProperty('--body', `'${f.body}'`);
  const l = LAYOUTS[design.layout];
  box.innerHTML = typeof l === "function" ? l(design) : l;
  box.querySelectorAll('.d-nav b').forEach(b => b.textContent = design.name);
}

LAYOUTS.magazine = NAV + `<div class="d-main">${TITLE}${BTN('Read now')}</div>${BOXES}`;
LAYOUTS.glass = NAV + `<div class="d-main d-glass">${TITLE}${BTN('Start now')}</div>`;

// Photo space: shows images/NAME.jpg when the file exists, a color block until then
// Checks NAME.png first, then NAME.jpg
function nextType(img) {
  if (img.src.endsWith('.png')) { img.classList.remove('cutout'); img.src = img.src.replace(/png$/, 'jpg'); }
  else img.remove();
}
const PIC = n => `<div class="d-pic"><img class="cutout" loading="lazy" decoding="async" src="images/${n}.png" alt="" onerror="nextType(this)"></div>`;
const HEAD = d => `<h2>${d.title}</h2><p>${d.line}</p>`;

LAYOUTS.tiles = d => NAV + `<div class="d-main d-tiles"><div class="d-word">${d.title}</div>${PIC(d.photo+'-1')}${PIC(d.photo+'-2')}${PIC(d.photo+'-3')}<div class="d-word d-alt">${d.line}</div>${PIC(d.photo+'-4')}</div>`;
LAYOUTS.blocks = d => NAV + `<div class="d-main">${HEAD(d)}${BTN('Start free')}</div><div class="d-blocks">${Array.from({length:36},(_,i)=>`<i style="height:${30+(i*37)%70}px;animation-delay:${i*.04}s"></i>`).join('')}</div>`;
LAYOUTS.bigword = d => NAV + `<div class="d-main d-bigword"><h2>${d.title}</h2>${PIC(d.photo+'-1')}<p>${d.line}</p>${BTN('Shop now')}</div>`;
LAYOUTS.showcase = d => NAV + `<div class="d-main d-two"><div>${HEAD(d)}${BTN('View projects')}</div><div>${PIC(d.photo+'-1')}<div class="d-thumbs">${PIC(d.photo+'-2')}${PIC(d.photo+'-3')}${PIC(d.photo+'-4')}</div></div></div>`;
LAYOUTS.hero = d => PIC(d.photo+'-1') + NAV + `<div class="d-main d-bottom">${HEAD(d)}${BTN('Explore')}</div>`;
