(() => {
  'use strict';

  const QUESTIONS = [
    {
      question: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
      options: [
        'Sed do eiusmod tempor',
        'Ut labore et dolore',
        'Magna aliqua enim',
        'Ad minim veniam'
      ],
      answer: 2
    },
    {
      question: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco?',
      options: [
        'Quis nostrud',
        'Laboris nisi ut',
        'Aliquip ex ea',
        'Commodo consequat'
      ],
      answer: 0
    },
    {
      question: 'Duis aute irure dolor in reprehenderit in voluptate velit esse?',
      options: [
        'Reprehenderit',
        'Voluptate velit',
        'Cillum dolore',
        'Eu fugiat nulla'
      ],
      answer: 3
    },
    {
      question: 'Excepteur sint occaecat cupidatat non proident sunt in?',
      options: [
        'Occaecat',
        'Cupidatat non',
        'Proident sunt',
        'Culpa qui'
      ],
      answer: 1
    },
    {
      question: 'Sed ut perspiciatis unde omnis iste natus error sit?',
      options: [
        'Voluptatem',
        'Accusantium',
        'Doloremque',
        'Laudantium'
      ],
      answer: 2
    }
  ];

  const app = document.getElementById('trivia-app');
  if (!app) return;

  const startScreen = document.getElementById('trivia-start');
  const playScreen = document.getElementById('trivia-play');
  const resultScreen = document.getElementById('trivia-result');
  const startBtn = document.getElementById('trivia-start-btn');
  const restartBtn = document.getElementById('trivia-restart');
  const nextBtn = document.getElementById('trivia-next');
  const statusEl = document.getElementById('trivia-status');
  const scoreEl = document.getElementById('trivia-score');
  const barEl = document.getElementById('trivia-bar');
  const stepEl = document.getElementById('trivia-step');
  const totalEl = document.getElementById('trivia-total');
  const counterEl = document.getElementById('trivia-counter');
  const questionEl = document.getElementById('trivia-question');
  const optionsEl = document.getElementById('trivia-options');
  const feedbackEl = document.getElementById('trivia-feedback');
  const resultTitleEl = document.getElementById('trivia-result-title');
  const finalScoreEl = document.getElementById('trivia-final-score');
  const resultTextEl = document.getElementById('trivia-result-text');

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  totalEl.textContent = String(QUESTIONS.length);
  if (counterEl) counterEl.textContent = `${QUESTIONS.length} preguntas`;

  function showScreen(screen) {
    startScreen.hidden = screen !== startScreen;
    playScreen.hidden = screen !== playScreen;
    resultScreen.hidden = screen !== resultScreen;
  }

  function updateProgress(value) {
    barEl.style.width = `${Math.max(0, Math.min(100, value))}%`;
  }

  function renderQuestion() {
    const current = QUESTIONS[currentIndex];
    answered = false;

    statusEl.textContent = 'En juego';
    scoreEl.textContent = String(score);
    stepEl.textContent = String(currentIndex + 1);
    questionEl.textContent = current.question;
    feedbackEl.textContent = '';
    feedbackEl.className = 'trivia-feedback';
    nextBtn.hidden = true;
    updateProgress((currentIndex / QUESTIONS.length) * 100);

    optionsEl.replaceChildren();

    current.options.forEach((optionText, optionIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'trivia-option';

      const keySpan = document.createElement('span');
      keySpan.className = 'trivia-option-key';
      keySpan.textContent = String(optionIndex + 1);

      const textSpan = document.createElement('span');
      textSpan.textContent = optionText;

      button.append(keySpan, textSpan);
      button.addEventListener('click', () => selectOption(optionIndex));
      optionsEl.appendChild(button);
    });
  }

  function selectOption(optionIndex) {
    if (answered) return;
    answered = true;

    const current = QUESTIONS[currentIndex];
    const isCorrect = optionIndex === current.answer;
    const buttons = Array.from(optionsEl.querySelectorAll('.trivia-option'));

    if (isCorrect) {
      score += 1;
      feedbackEl.textContent = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
      feedbackEl.classList.add('ok');
    } else {
      feedbackEl.textContent = 'Sed do eiusmod tempor incididunt ut labore et dolore.';
      feedbackEl.classList.add('ko');
    }

    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === current.answer) button.classList.add('is-correct');
      else if (index === optionIndex) button.classList.add('is-wrong');
      else button.classList.add('is-dim');
    });

    scoreEl.textContent = String(score);
    updateProgress(((currentIndex + 1) / QUESTIONS.length) * 100);

    nextBtn.textContent = currentIndex + 1 < QUESTIONS.length ? 'Siguiente' : 'Ver resultado';
    nextBtn.hidden = false;
    nextBtn.focus();
  }

  function nextStep() {
    if (!answered) return;
    currentIndex += 1;

    if (currentIndex < QUESTIONS.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }

  function showResult() {
    statusEl.textContent = 'Terminada';
    updateProgress(100);
    finalScoreEl.textContent = `${score} / ${QUESTIONS.length}`;

    const ratio = QUESTIONS.length ? score / QUESTIONS.length : 0;
    if (ratio === 1) {
      resultTitleEl.textContent = 'Lorem ipsum dolor';
      resultTextEl.textContent = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.';
    } else if (ratio >= 0.5) {
      resultTitleEl.textContent = 'Sit amet consectetur';
      resultTextEl.textContent = 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';
    } else {
      resultTitleEl.textContent = 'Duis aute irure';
      resultTextEl.textContent = 'Excepteur sint occaecat cupidatat non proident, sunt in culpa.';
    }

    showScreen(resultScreen);
  }

  function startGame() {
    currentIndex = 0;
    score = 0;
    answered = false;
    showScreen(playScreen);
    renderQuestion();
  }

  startBtn.addEventListener('click', startGame);
  restartBtn.addEventListener('click', startGame);
  nextBtn.addEventListener('click', nextStep);

  document.addEventListener('keydown', (event) => {
    if (!playScreen.hidden) {
      if (!answered && /^[1-4]$/.test(event.key)) {
        const optionButtons = optionsEl.querySelectorAll('.trivia-option');
        const target = optionButtons[Number(event.key) - 1];
        if (target && !target.disabled) {
          event.preventDefault();
          target.click();
        }
      } else if (answered && event.key === 'Enter' && event.target !== nextBtn) {
        event.preventDefault();
        nextBtn.click();
      }
    } else if (!startScreen.hidden && event.key === 'Enter' && event.target !== startBtn) {
      if (event.target.closest('a')) return;
      event.preventDefault();
      startGame();
    }
  });
})();
