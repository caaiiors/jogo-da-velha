const cells = document.querySelectorAll('[data-cell]');
const board = document.querySelector('.board');
const winningMessage = document.getElementById('winningMessage');
const messageText = document.getElementById('messageText');
const restartButton = document.getElementById('restartButton');

let isCircleTurn = false;

const winningCombinations = [
    [0, 1 ,2],
    [3, 4 ,5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const startGame = () =>  {
    isCircleTurn = false;

    for (const cell of cells) {
        cell.classList.remove('x');
        cell.classList.remove('circle');
        cell.textContent = '';
        cell.addEventListener('click', handleClick, { once: true});
    }

    winningMessage.style.display = 'none';
};

const endGame = (draw) => {
    if (draw){
    messageText.innerText = 'Empate!';
} else {
    messageText.innerText = isCircleTurn ? 'O venceu!' : 'X venceu!'
    }
    winningMessage.style.display = 'block';
};

const checkForWin = (currentPlayer) => {
    return winningCombinations.some(combination => {
        return combination.every(index => {
            return cells[index].classList.contains(currentPlayer);
        })
    })
}

const checkForDraw = () => {
    return [...cells].every(cell => {
        return cell.classList.contains('x') || cell.classList.contains('circle');
    });
};

const placeMark = (cell, classToAdd) => {
    cell.classList.add(classToAdd);
    cell.textContent = classToAdd === 'x' ? 'X' : 'O';
};

const swapTurns = () => {
    isCircleTurn = !isCircleTurn;
};

const handleClick = (e) => {
    const cell = e.target;
    const classToAdd = isCircleTurn ? 'circle' : 'x';

    placeMark(cell, classToAdd);
    
    const isWin = checkForWin(classToAdd);
    const isDraw = checkForDraw();

    if (isWin) {
        endGame(false);
    } else if (isDraw) {
        endGame(true)
    } else {
        swapTurns();
    }
};

restartButton.addEventListener('click', startGame);
startGame();