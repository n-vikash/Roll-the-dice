'use strict';
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');
const player2 = document.querySelector('.player--2');
const player3 = document.querySelector('.player--3');
const score0 = document.getElementById('score--0');
const score1 = document.getElementById('score--1');
const score2 = document.getElementById('score--2');
const score3 = document.getElementById('score--3');
const current0 = document.querySelector('#current--0');
const current1 = document.querySelector('#current--1');
const current2 = document.querySelector('#current--2');
const current3 = document.querySelector('#current--3');
const dice_sh = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

score0.textContent = 0;
score1.textContent = 0;
score2.textContent = 0;
score3.textContent = 0;
dice_sh.classList.add('hidden');
let currentScore = 0;
let activeplayer = 0;
let score = [0, 0, 0, 0];
let playing = true;
let p_play = 0;
let o_play = 0;
const switchplayer = function () {
  document.getElementById(`current--${activeplayer}`).textContent = 0;
  currentScore = 0;
  document
    .querySelector(`.player--${activeplayer}`)
    .classList.remove('player--active');
  activeplayer = activeplayer == 3 ? 0 : activeplayer + 1;
  document
    .querySelector(`.player--${activeplayer}`)
    .classList.add('player--active');

  // player0.classList.toggle('player--active');
  // player1.classList.toggle('player--active');
  // player2.classList.toggle('player--active');
  // player3.classList.toggle('player--active');
};
//dice event
btnRoll.addEventListener('click', function () {
  if (playing) {
    const dice = Math.trunc(Math.random() * 6) + 1;

    dice_sh.src = `dice-${dice}.png`;
    dice_sh.classList.remove('hidden');
    if (dice != 1) {
      currentScore += dice;
      document.getElementById(`current--${activeplayer}`).textContent =
        currentScore;
    } else {
      switchplayer();
    }
  }
});

//newgame
btnNew.addEventListener('click', function () {
  playing = true;
  currentScore = 0;
        document
    .querySelector(`.player--${activeplayer}`)
    .classList.remove('player--active');
  activeplayer = 0;
  current0.textContent = 0;
  current1.textContent = 0;
  score = [0, 0, 0, 0];
  score0.textContent = 0;
  score1.textContent = 0;
  score2.textContent = 0;
  score3.textContent = 0;
  dice_sh.classList.add('hidden');
  player0.classList.add('player--active');
  console.log( activeplayer);
  document
    .querySelector(`.player--${activeplayer}`)
    .classList.remove('player--winner');
});

// hold
btnHold.addEventListener('click', function () {
  if (currentScore != 0) {
    if (playing) {
      document.getElementById(`current--${activeplayer}`).textContent = 0;
      score[activeplayer] += currentScore;
      document.getElementById(`score--${activeplayer}`).textContent =
        score[activeplayer];
      if (score[activeplayer] >= 100) {
        playing = false;
        document.getElementById(`name--${activeplayer}`).textContent="you won🎊";
        document
          .querySelector(`.player--${activeplayer}`)
          .classList.add('player--winner');
      } else {
        switchplayer();
      }
    }
  } else {
    alert('you have to roll the dice');
  }
});
