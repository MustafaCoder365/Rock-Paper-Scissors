let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

updateScoreElement();

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = '';

  if (playerMove === computerMove) {
    result = 'Tie.';
  } else if (
    (playerMove === 'rock' && computerMove === 'scissors') ||
    (playerMove === 'paper' && computerMove === 'rock') ||
    (playerMove === 'scissors' && computerMove === 'paper')
  ) {
    result = 'You win.';
  } else {
    result = 'You lose.';
  }

  if (result === 'You win.') score.wins++;
  else if (result === 'You lose.') score.losses++;
  else score.ties++;

  localStorage.setItem('score', JSON.stringify(score));

  document.querySelector('.js-result').innerHTML = result;

  document.querySelector('.js-moves').innerHTML = `
    <div class="result-moves">
      <div class="move-box">
        <p>You</p>
        <img class="result-img" src="./assest/imgs/${playerMove}-icons.png">
      </div>

      <strong class="vs">VS</strong>

      <div class="move-box">
        <p>Computer</p>
        <img class="result-img" src="./assest/imgs/${computerMove}-icons.png">
      </div>
    </div>
  `;

  updateScoreElement();
}

function updateScoreElement() {
  document.querySelector(
    '.js-score'
  ).innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function pickComputerMove() {
  const random = Math.random();
  if (random < 1 / 3) return 'rock';
  if (random < 2 / 3) return 'paper';
  return 'scissors';
}
