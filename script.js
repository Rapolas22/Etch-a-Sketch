

function buildTheGrid(gridElement){

    let squares = new DocumentFragment();

    for(let i = 0 ; i < 16*16; i++){
        let square = document.createElement('div');
        square.classList.add('square');
        squares.appendChild(square);
    }
    gridElement.appendChild(squares);
}

buildTheGrid(document.querySelector('.grid'));