const $ = (id) => document.getElementById(id);

let designs = [];
let fonts = {};

const swatches = (design) =>
  design.swatches || [
    ["Background", design.colors[0]],
    ["Text", design.colors[1]],
    ["Accent", design.colors[2]],
  ];

const ink = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) =>
    parseInt(hex.slice(i, i + 2), 16),
  );

  return r * 0.299 + g * 0.587 + b * 0.114 > 140 ? "#000" : "#fff";
};

function open(design) {
  renderDesign(design, fonts, $("preview"));
  $("name").textContent = design.name;
  $("colors").innerHTML = "";

  swatches(design).forEach(([name, hex]) => {
    const button = document.createElement("button");
    button.textContent = `${name} ${hex}`;
    button.style.background = hex;
    button.style.color = ink(hex);
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(hex);
        button.textContent = `${name} copied`;
      } catch {
        button.textContent = `${name} ${hex}`;
      }
    };

    $("colors").append(button);
  });

  const [bg, text, accent, on] = design.colors;
  const font = fonts[design.font];

  $("code").textContent = `:root {
  --bg: ${bg};
  --text: ${text};
  --accent: ${accent};
  --on-accent: ${on};
  --title-font: '${font.title}', sans-serif;
  --body-font: '${font.body}', sans-serif;
}`;
  $("copy").textContent = "Copy CSS";
}

function list(query = "") {
  $("grid").innerHTML = "";

  designs.forEach((design, index) => {
    const words = (
      design.name +
      " " +
      swatches(design)
        .map((swatch) => swatch[0])
        .join(" ")
    ).toLowerCase();

    if (!words.includes(query.toLowerCase())) {
      return;
    }

    const card = document.createElement("button");
    card.className = "card";
    card.innerHTML = `<span>${design.colors
      .slice(0, 3)
      .map((color) => `<i style="background:${color}"></i>`)
      .join("")}</span><b>${design.name}</b>`;
    card.onclick = () => {
      location.hash = "design-" + index;
    };

    $("grid").append(card);
  });
}

function route() {
  const hash = location.hash.slice(1);
  const design = hash.startsWith("design-") && designs[hash.slice(7)];

  $("welcome").hidden = !!hash;
  $("designs").hidden = hash !== "designs";
  $("detail").hidden = !design;

  if (design) {
    open(design);
  }

  scrollTo(0, 0);
}

$("search").oninput = (event) => list(event.target.value);
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("code").textContent);
    $("copy").textContent = "Copied";
  } catch {
    $("copy").textContent = "Select the code and copy it";
  }
};

addEventListener("hashchange", route);

Promise.all(
  ["designs.json", "fonts.json"].map((file) =>
    fetch(file).then((response) => response.json()),
  ),
)
  .then(([loadedDesigns, loadedFonts]) => {
    designs = loadedDesigns;
    fonts = loadedFonts;
    list();
    route();
  })
  .catch(() => {
    $("welcome").querySelector("p").textContent =
      "Open this page with Live Server to load the designs.";
  });
