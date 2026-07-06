// const container = document.getElementById("main-container");

// function createTheGrid()
// {
//     for (let i = 0; i < 16; i++) {
//         for(let j = 0; j < 16; j++) {
//             const square = document.createElement("div");
//             square.classList.add("square");
//             container.appendChild(square);
//         }
//     }

// }

function buildGrid(x, y, cellSize, gridElement) {
  gridElement.style.display = "grid";
  gridElement.style.gridTemplateColumns = `repeat(${x}, ${cellSize}px)`;
  gridElement.style.gridTemplateRows = `repeat(${y}, ${cellSize}px)`;
 
  let squares = new DocumentFragment();

  for (let i = 0; i < x * y; i++) {
    let square = document.createElement('div');
    square.className = 'square';
    squares.appendChild(square);
  }

  gridElement.appendChild(squares);
}


buildGrid(16, 16, 25,  document.querySelector(".grid"));
