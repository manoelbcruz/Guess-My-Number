'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;
let wins = false;

function displayMessage(message) {
  document.querySelector('.message').textContent = message;
}

function verifyNumber() {
  const guess = Number(document.querySelector('.guess').value);
  if (score > 1 && !wins) {
    if (!guess) {
      displayMessage('No number!');
    } else if (guess > 20 || guess < 0) {
      displayMessage('Invalid number');
    } else if (guess === secretNumber) {
      wins = true;
      if (highscore < score) highscore = score;
      displayMessage('Correct number');
      document.querySelector('.number').textContent = secretNumber;
      document.querySelector('.highscore').textContent = highscore;
      document.querySelector('body').style.backgroundColor = '#60b347';
      document.querySelector('.number').style.width = '30rem';
    } else {
      score--;
      document.querySelector('.score').textContent = score;
      displayMessage(guess > secretNumber ? 'Too high!' : 'Too low');
    }
  } else {
    if (wins) displayMessage('Correct number');
    else {
      displayMessage('You lost the game!');
      document.querySelector('.score').textContent = 0;
    }
  }
}

function againBtn() {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  wins = false;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.score').textContent = score;
  displayMessage('Start guessing...');
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
}

document.querySelector('.check').addEventListener('click', verifyNumber);
document.querySelector('.guess').addEventListener('keydown', function (k) {
  if (k.key == 'Enter') verifyNumber();
});
document.querySelector('.again').addEventListener('click', againBtn);
