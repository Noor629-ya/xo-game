let title = document.querySelector('.title');
let turn = 'x';
let squares = [];
let gameOver = false;

function winner() {
    for (let i = 1; i < 10; i++) {
        squares[i] = document.getElementById('item' + i).innerHTML;
    }

    let winCases = [
        [1,2,3], [4,5,6], [7,8,9],
        [1,4,7], [2,5,8], [3,6,9],
        [1,5,9], [3,5,7]
    ];

    for (let i = 0; i < winCases.length; i++) {
        let [a, b, c] = winCases[i];

        if (squares[a] == squares[b] && squares[b] == squares[c] && squares[a] != '') {
            title.innerHTML = squares[a] + ' winner';
            gameOver = true;
            endGame();
            return;
        }
    }

    // draw
    if (!squares.includes('') && !gameOver) {
        title.innerHTML = 'Draw';
        endGame();
    }
}

function endGame() {
    let interval = setInterval(() => {
        title.innerHTML += '.';
    }, 500);

    setTimeout(() => {
        clearInterval(interval);
        location.reload();
    }, 3000);
}

function game(id) {
    if (gameOver) return;

    let element = document.getElementById(id);

    if (element.innerHTML == '') {
        if (turn === 'x') {
            element.innerHTML = 'X';
            turn = 'o';
            title.innerHTML = 'O Turn';
        } else {
            element.innerHTML = 'O';
            turn = 'x';
            title.innerHTML = 'X Turn';
        }
    }

    winner();
}