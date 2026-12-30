# Project prompt

Build "Huecraft", a website that suggests web colors and styles, using plain HTML, CSS and JavaScript (no Node, no framework).

Pages
1. Welcome: large headline, three floating color cards, "Explore designs" button.
2. Designs: searchable grid of cards, each showing its name and colors.
3. Design view: name, three color cards, live preview, "Copy CSS" button with the code.

The live preview always shows the finished design. Tapping a color card copies its hex code.

Look: Egyptian blue #041E3E, stone blue #6398C2, scarlet #E82C34, with the Huecraft logo. Design list shows sample websites, 10 at a time with Load more. Color cards are 2:3 with name, line and copyable hex. Back, Home, Previous and Next buttons.

Data: designs.json (name, layout, font, animation, colors as background/text/accent/on-accent, swatches, title, line, photo). fonts.json holds font pairs. layouts.js builds each layout.
