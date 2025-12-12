const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
let score = 0;
function createSquare() {
const square = document.createElement('div');
square.classList.add('square');
// Случайная позиция
const x = Math.random() * (gameArea.clientWidth - 50);
const y = Math.random() * (gameArea.clientHeight - 50);
square.style.left = `${x}px`;
square.style.top = `${y}px`;
// Клик по квадрату
square.onclick = function () {
score++;
scoreDisplay.textContent = score;
gameArea.removeChild(square);
createSquare();
};
// Удалить через 2 секунды, если не кликнули
setTimeout(() => {
if (gameArea.contains(square)) {
gameArea.removeChild(square);
createSquare();
}
}, 2000);
gameArea.appendChild(square);
}

// Запуск игры
createSquare();