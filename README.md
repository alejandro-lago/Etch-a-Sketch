# Etch-a-Sketch

A browser-based Etch-a-Sketch built with vanilla JavaScript. Pick a grid size, hover over the squares to draw, and reset the canvas whenever you want to start over.

This is a small project to practice JavaScript and DOM manipulation.

## Features

- Choose the grid size (from 1 to 100 squares per side)
- Draw by hovering over the squares
- Reset the canvas and pick a new size
- No dependencies, frameworks, or build step

## How to Run

Clone the repository and open `index.html` in your browser:

```bash
git clone git@github.com:alejandro-lago/Etch-a-Sketch.git
cd Etch-a-Sketch
```

You can also serve it locally with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project Structure

```
.
├── index.html   # Page markup
├── style.css    # Layout and styling
└── script.js    # Grid generation, drawing and reset logic
```

## Tech Stack

- HTML5
- CSS3 (Flexbox)
- JavaScript (ES6)

## License

This project is open source and available for learning purposes.
