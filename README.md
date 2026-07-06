# Etch-A-Sketch

A browser-based version of the classic Etch-A-Sketch toy, built with HTML, CSS, and vanilla JavaScript. Draw on a customizable grid by hovering your mouse over the squares.

## Features

- **Dynamic grid generation** — create a grid of any size (e.g. 16x16, 32x32, up to 100x100)
- **Hover-to-draw** — squares change color as you move your mouse over them
- **New grid button** — clear the canvas and generate a fresh grid with a custom size
- **Responsive layout** — grid squares resize automatically to fit the container

## Demo

![alt text](image.png)

## Getting Started

### Prerequisites

No dependencies or build tools required — just a modern web browser.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/etch-a-sketch.git
   ```
2. Navigate into the project folder:
   ```bash
   cd etch-a-sketch
   ```
3. Open `index.html` in your browser.

## Usage

1. Click the **"New Grid"** button.
2. Enter the desired grid size when prompted (e.g. `16` for a 16x16 grid).
3. Move your mouse over the squares to "draw" — each square changes color on hover.
4. Click **"New Grid"** again at any time to reset and start over with a different size.

## Project Structure

```
etch-a-sketch/
├── index.html      # Main HTML structure
├── style.css       # Grid and UI styling
├── script.js       # Grid generation and hover logic
└── README.md
```

## How It Works

- The grid container is dynamically populated with `div` elements based on the user-specified size.
- Each square listens for a `mouseover` event that triggers a color change.
- The **"New Grid"** button clears the existing grid and rebuilds it with the new dimensions.

```javascript
function buildTheGrid(size, gridElement){

    let squares = new DocumentFragment();
    const squareSize = (1/size) * 100 + "%";

    for(let i = 0 ; i < size*size; i++){
        let square = document.createElement('div');
        square.classList.add('square');
        square.style.width = `${squareSize}`;
        square.style.height = `${squareSize}`;
        squares.appendChild(square);

        square.addEventListener('mouseover', () => {
            square.style.backgroundColor = 'red';
        });
    }
    gridElement.appendChild(squares);
    
}
```

## Possible Improvements

- [ ] Add a color picker for custom drawing colors
- [ ] Add a "rainbow mode" that assigns random colors on hover
- [ ] Add a "darken on hover" mode where repeated hovering darkens the square progressively
- [ ] Add a clear/reset button separate from the resize button
- [ ] Add touch support for mobile devices

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

Inspired by the classic Etch-A-Sketch toy — built as a practice project for DOM manipulation and event handling in JavaScript.
