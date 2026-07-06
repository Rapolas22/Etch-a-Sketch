
const resetBtn = document.getElementById("reset");
const newGridBtn = document.getElementById("newGrid");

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

buildTheGrid(16, document.querySelector('.grid'));


resetBtn.addEventListener('click', () => {
    const squares = document.querySelectorAll('.square');
    squares.forEach(square => {
        square.style.backgroundColor = 'white';
    });
});

newGridBtn.addEventListener('click', () => {
    const promptValue = prompt("Enter the number of squares per side (max 100):");
    const value = parseInt(promptValue);

    if(value > 0 && value <= 100)
    {
        document.querySelector('.grid').textContent = '';
        buildTheGrid(value, document.querySelector('.grid'));
        // const squares = document.querySelectorAll('.square');
        // squares.forEach(square => {
        //     square.addEventListener('mouseover', () => {
        //         square.style.backgroundColor = 'red';
        //     });
        // });
    }
    else{
        alert("Please enter a valid number between 1 and 100.");
    }
});

