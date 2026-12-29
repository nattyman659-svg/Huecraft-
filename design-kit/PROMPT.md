# Project prompt

Build "Huecraft", a website that suggests web colors and styles, using plain HTML, CSS and JavaScript (no Node, no framework).

Pages
1. Welcome: large headline, three floating color cards, "Explore designs" button.
2. Designs: searchable grid of cards, each showing its name and colors.
3. Design view: name, three color cards, live preview, "Copy CSS" button with the code.

The live preview always shows the finished design. Tapping a color card copies its hex code.

Look: ivory #F8F8F5, coal #070707, royal blue #1450C8. Calm frame, colorful designs, rounded cards, gentle motion, readable on phones, keyboard focus visible, reduced motion respected.

Data: designs.json (name, layout, font, animation, colors as background/text/accent/on-accent, swatches, title, line, photo). fonts.json holds font pairs. layouts.js builds each layout.
