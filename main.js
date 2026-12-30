const $ = id => document.getElementById(id);

let designs = [];
let fonts = {};
let order = [];
let found = [];
let shown = 0;
let current = 0;

const swatches = design =>
  design.swatches || [
    ["Background", design.colors[0]],
    ["Text", design.colors[1]],
    ["Accent", design.colors[2]],
  ];

const ink = hex => {
  const [r, g, b] = [1, 3, 5].map(index =>
    parseInt(hex.slice(index, index + 2), 16),
  );

  return r * 0.299 + g * 0.587 + b * 0.114 > 140 ? "#000" : "#fff";
};

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

const sizer = new ResizeObserver(entries =>
  entries.forEach(entry => {
    entry.target.firstChild.style.transform =
      `scale(${entry.contentRect.width / 800})`;
  }),
);

function loadMore() {
  found.slice(shown, shown + 10).forEach(index => {
    const design = designs[index];
    const card = document.createElement("div");

    card.className = "card";
    card.innerHTML = `
      <div class="thumb" inert><div></div></div>
      <b></b>
      <a href="#design-${index}"></a>
    `;

    renderDesign(design, fonts, card.querySelector(".thumb > div"));
    card.querySelector("b").textContent = design.name;
    card.querySelector("a").setAttribute("aria-label", `Open ${design.name}`);
    $("grid").append(card);
    sizer.observe(card.querySelector(".thumb"));
  });

  shown += 10;
  $("more").hidden = shown >= found.length;
}

function search(query = "") {
  const normalizedQuery = query.toLowerCase();

  found = order.filter(index => {
    const searchableText =
      `${designs[index].name} ` +
      swatches(designs[index])
        .map(([name]) => name)
        .join(" ");

    return searchableText.toLowerCase().includes(normalizedQuery);
  });

  sizer.disconnect();
  $("grid").innerHTML = found.length ? "" : "<p>No designs found.</p>";
  shown = 0;
  loadMore();
}

function open(index) {
  current = index;

  const design = designs[index];
  const font = fonts[design.font];

  $("name").textContent = design.name;
  renderDesign(design, fonts, $("preview"));
  $("colors").innerHTML = "";

  swatches(design).forEach(([name, hex]) => {
    const card = document.createElement("div");
    const button = document.createElement("button");

    card.className = "color";
    card.style.background = hex;
    card.style.color = ink(hex);
    card.innerHTML = `<span>${name}</span><hr>`;
    button.textContent = `${hex} · Copy`;
    card.append(button);

    card.onclick = async () => {
      button.textContent = (await copy(hex)) ? "Copied!" : hex;
      setTimeout(() => {
        button.textContent = `${hex} · Copy`;
      }, 1500);
    };

    $("colors").append(card);
  });

  const [background, text, accent, onAccent] = design.colors;

  $("code").textContent = `:root {
  --bg: ${background};
  --text: ${text};
  --accent: ${accent};
  --on-accent: ${onAccent};
  --title-font: '${font.title}', sans-serif;
  --body-font: '${font.body}', sans-serif;
}`;
  $("copy").textContent = "Copy CSS";
}

function step(direction) {
  const at = order.indexOf(current);
  const nextIndex =
    (at + direction + order.length) % order.length;

  location.hash = `design-${order[nextIndex]}`;
}

function route() {
  const hash = location.hash.slice(1);
  const index = hash.startsWith("design-")
    ? Number(hash.slice(7))
    : -1;

  $("home").hidden = hash === "designs" || !!designs[index];
  $("designs").hidden = hash !== "designs";
  $("detail").hidden = !designs[index];
document.body.classList.toggle('on-home', !$('home').hidden);
  if (designs[index]) {
    open(index);
  }

  scrollTo(0, 0);
}

$("more").onclick = loadMore;
$("search").oninput = event => search(event.target.value);
$("prev").onclick = () => step(-1);
$("next").onclick = () => step(1);
$("copy").onclick = async () => {
  const copied = await copy($("code").textContent);

  $("copy").textContent = copied
    ? "Copied!"
    : "Select the code and copy it";
};

addEventListener("hashchange", route);

Promise.all(
  ["designs.json", "fonts.json"].map(file =>
    fetch(file).then(response => response.json()),
  ),
)
  .then(([designData, fontData]) => {
    designs = designData;
    fonts = fontData;
    order = designs
      .map((_, index) => index)
      .sort(
        (first, second) =>
          !!designs[second].swatches - !!designs[first].swatches,
      );
    search();
    route();
  })
  .catch(() => {
    $("home").querySelector("p").textContent =
      "Open this page with Live Server to load the designs.";
  });
