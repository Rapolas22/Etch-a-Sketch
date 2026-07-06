
function buildTheGrid(gridElement){

    let squares = new DocumentFragment();

    for(let i = 0 ; i < 16*16; i++){
        let square = document.createElement('div');
        square.classList.add('square');
        squares.appendChild(square);

        // square.addEventListener('mouseover', () => {
        //     square.style.backgroundColor = 'red';
        // });
    }
    gridElement.appendChild(squares);
}

buildTheGrid(document.querySelector('.grid'));

const squares = document.querySelectorAll('.square');

squares.forEach(square => {
    square.addEventListener('mouseover', () => {
        square.style.backgroundColor = 'red';
    });
});

const resetBtn = document.getElementById("reset");

resetBtn.addEventListener('click', () => {
    squares.forEach(square => {
        square.style.backgroundColor = 'white';
    });
});