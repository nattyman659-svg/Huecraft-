const BTN = (text) => `<button class="d-btn">${text}</button>`;
const NAV =
  '<nav class="d-nav"><b>MyBrand</b>' + BTN("Contact") + "</nav>";
const TITLE =
  "<h2>Make ideas real</h2>" +
  "<p>A short line that explains what you offer.</p>";
const BOXES =
  '<div class="d-boxes"><i></i><i></i><i></i></div>';

const LAYOUTS = {
  center:
    NAV +
    `<div class="d-main">${TITLE}${BTN("Get started")}</div>` +
    BOXES,
  split:
    NAV +
    `<div class="d-main d-two"><div>${TITLE}${BTN(
      "See work",
    )}</div><div class="d-shape"></div></div>`,
  poster:
    NAV +
    `<div class="d-main">${TITLE}<span class="d-badge">Join us</span></div>`,
  cards:
    NAV +
    `<div class="d-main">${TITLE}</div>` +
    BOXES,
  side:
    `<div class="d-side">${NAV}<div class="d-main">${TITLE}${BTN(
      "Read more",
    )}</div></div>`,
};

// design = one item of designs.json, fonts = fonts.json, box = an element
function renderDesign(design, fonts, box) {
  const font = fonts[design.font];
  const id = "font-" + design.font;

  if (!document.getElementById(id)) {
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=" +
      font.title.replaceAll(" ", "+") +
      "&family=" +
      font.body.replaceAll(" ", "+") +
      "&display=swap";
    document.head.append(link);
  }

  box.className = `design ${design.layout} ${design.animation}`;

  const [bg, text, accent, onAccent] = design.colors;
  Object.entries({ bg, text, accent, on: onAccent }).forEach(([key, value]) => {
    box.style.setProperty("--" + key, value);
  });

  box.style.setProperty("--title", `'${font.title}'`);
  box.style.setProperty("--body", `'${font.body}'`);

  const layout = LAYOUTS[design.layout];
  box.innerHTML = typeof layout === "function" ? layout(design) : layout;
}

LAYOUTS.magazine =
  NAV +
  `<div class="d-main">${TITLE}${BTN("Read now")}</div>` +
  BOXES;
LAYOUTS.glass =
  NAV +
  `<div class="d-main d-glass">${TITLE}${BTN("Start now")}</div>`;

// Photo space: shows images/NAME.jpg when the file exists, a color block until then
const PIC = (name) =>
  `<div class="d-pic"><img src="images/${name}.jpg" alt="" onerror="this.remove()"></div>`;
const HEAD = (design) =>
  `<h2>${design.title}</h2><p>${design.line}</p>`;

LAYOUTS.tiles = (design) =>
  NAV +
  `<div class="d-main d-tiles"><div class="d-word">${design.title}</div>${PIC(
    design.photo + "-1",
  )}${PIC(design.photo + "-2")}${PIC(design.photo + "-3")}<div class="d-word d-alt">${
    design.line
  }</div>${PIC(design.photo + "-4")}</div>`;

LAYOUTS.blocks = (design) =>
  NAV +
  `<div class="d-main">${HEAD(design)}${BTN("Start free")}</div>` +
  `<div class="d-blocks">${Array.from(
    { length: 36 },
    (_, index) =>
      `<i style="height:${
        30 + ((index * 37) % 70)
      }px;animation-delay:${index * 0.04}s"></i>`,
  ).join("")}</div>`;

LAYOUTS.bigword = (design) =>
  NAV +
  `<div class="d-main d-bigword"><h2>${design.title}</h2>${PIC(
    design.photo + "-1",
  )}<p>${design.line}</p>${BTN("Shop now")}</div>`;

LAYOUTS.showcase = (design) =>
  NAV +
  `<div class="d-main d-two"><div>${HEAD(design)}${BTN(
    "View projects",
  )}</div><div>${PIC(design.photo + "-1")}<div class="d-thumbs">${PIC(
    design.photo + "-2",
  )}${PIC(design.photo + "-3")}${PIC(design.photo + "-4")}</div></div></div>`;

LAYOUTS.hero = (design) =>
  PIC(design.photo + "-1") +
  NAV +
  `<div class="d-main d-bottom">${HEAD(design)}${BTN("Explore")}</div>`;
