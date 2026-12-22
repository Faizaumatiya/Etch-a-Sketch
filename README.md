# Etch-a-Sketch ✏️

A browser sketchpad: move your mouse over the grid to draw a pixelated trail in random colours,
which build up like pencil shading the more you draw over them.
As someone who draws on Procreate every day, this was the project I was most excited to build.

**[🔗 Try it live](https://faizaumatiya.github.io/etch-a-sketch/)** &nbsp;·&nbsp; Built with `html` `css` `javascript`

![Drawing on the Etch-a-Sketch](./screenshots/demo.gif)

## Screenshots

| Drawing on the 16 × 16 grid                                                          | Shading builds up over 10 passes                                                  |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| ![Rainbow drawing on the default 16 × 16 grid](./screenshots/16%20x%2016%20grid.png) | ![Squares going from faint to solid colour](./screenshots/faint%20to%20solid.png) |

| Choosing a new grid size                                                                   | A new 64 × 64 grid in the same space                               |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| ![Popup asking for the number of squares per side](./screenshots/change%20grid%20size.png) | ![Drawing on a 64 × 64 grid](./screenshots/64%20x%2064%20grid.png) |

## Features

- Starts with a **16 × 16 grid** of squares
- **Hover to draw:** squares change colour as your mouse passes over them
- **Rainbow colours:** every pass gives a square a new random RGB colour _(extra credit)_
- **Shading:** each pass makes a square's colour 10% stronger, so it's fully solid after 10 passes _(extra credit)_
- **Grid Size button:** a popup asks how many squares per side you want (up to 100)
- The new grid always fills **the same 960 × 960 px space**, whether it's 16 × 16 or 64 × 64

## How it works

- **Everything is built with JavaScript:** the button, the container and every square are created with
  `document.createElement()`. None of the squares are written by hand in the HTML.
- **Flexbox layout:** the container is 960px wide and uses `flex-flow: row wrap`. Each square's size is
  `960 / squares per side`, so any grid size fits the same space.
- **One event listener for the whole grid:** instead of adding a listener to every square, a single `mouseover`
  listener on the container checks which square the mouse is over (this is called _event delegation_).
- **Shading:** each square stores its own opacity in a `data-opacity` attribute. Every pass adds 0.1 (capped at 1),
  and that value becomes the 4th number in the square's `rgba()` colour. Because only the colour is transparent,
  not the whole square, the grid lines stay solid.
- **Resizing:** the button opens a `prompt()`, checks the number, removes the old squares and builds a new grid.

## What I learned

- Creating and removing DOM elements with JavaScript
- Event listeners and event delegation
- Flexbox, and how borders change an element's size (fixed with `box-sizing: border-box`)
- Storing information on an element with `data-` attributes, and that they're always saved as text,
  so they need converting back with `Number()`
- The difference between `opacity` (fades the whole element, borders too) and an `rgba()` colour
  (fades only that colour)
- Validating user input, and why limiting the grid to 100 × 100 keeps the browser from slowing down
- Debugging with the browser's developer tools and `console.log`

## Run it locally

```bash
git clone https://github.com/Faizaumatiya/etch-a-sketch.git
cd etch-a-sketch
# open index.html in your browser
```

---

Built by [Faiza Umatiya](https://github.com/Faizaumatiya) as part of
[The Odin Project](https://www.theodinproject.com/lessons/foundations-etch-a-sketch) Foundations course.
