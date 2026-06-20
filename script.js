/* ═══════════════════════════════════════════════════════════════
   FATHER'S DAY — Scrapbook Interactivity and Games
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initNavigation();
  initScrollReveal();
  initHeroParallax();
  initDadJokes();
  initMemoryGame();
  initQuiz();
  initCoupons();
  initLetter();
  initKonamiCode();
});

/* ═══════════════════════════════════════════════════════════════
   1. NAVIGATION & LAYOUT
   ═══════════════════════════════════════════════════════════════ */
function initNavigation() {
  const nav = document.getElementById('main-nav');
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-links a');

  // Sticky Nav style on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Mobile Hamburger menu toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('open');
  });

  // Close nav on click of links (mobile view)
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      hamburger.classList.remove('active');
      navLinksContainer.classList.remove('open');
    });
  });

  // Smooth scroll active state highlighting
  const sections = document.querySelectorAll('section');
  const navObserverOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach(section => navObserver.observe(section));
}

/* ═══════════════════════════════════════════════════════════════
   2. SCROLL REVEAL ANIMATION
   ═══════════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ═══════════════════════════════════════════════════════════════
   3. HERO PARALLAX & ANIMATION
   ═══════════════════════════════════════════════════════════════ */
function initHeroParallax() {
  const hero = document.getElementById('hero');
  const floaters = document.querySelectorAll('.floating-element');

  if (!hero) return;

  hero.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Calculate normalized position from -1 to 1
    const x = (clientX - innerWidth / 2) / (innerWidth / 2);
    const y = (clientY - innerHeight / 2) / (innerHeight / 2);

    floaters.forEach((floater, index) => {
      // Alternate direction and intensity of parallax
      const multiplier = (index % 3 + 1) * 15;
      const xOffset = x * multiplier;
      const yOffset = y * multiplier;
      floater.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
  });

  // Stagger letter animations on title
  const letters = document.querySelectorAll('.mixed-title span');
  letters.forEach(letter => {
    // Generate random skew and rotation for ransom note look
    const randomRot = (Math.random() * 8 - 4).toFixed(1);
    letter.style.setProperty('--rot', `${randomRot}deg`);
  });
}

/* ═══════════════════════════════════════════════════════════════
   4. DAD JOKE MACHINE
   ═══════════════════════════════════════════════════════════════ */
const DAD_JOKES = [
  "I'm reading a book about anti-gravity. It's impossible to put down!",
  "Why don't scientists trust atoms? Because they make up everything!",
  "What do you call a fake noodle? An impasta!",
  "How does a penguin build its house? Igloos it together!",
  "Why did the scarecrow win an award? He was outstanding in his field!",
  "I used to hate facial hair, but then it grew on me.",
  "What do you call a bear with no teeth? A gummy bear!",
  "Why can't a bicycle stand on its own? It's two-tired!",
  "What did the ocean say to the beach? Nothing, it just waved.",
  "I'm on a seafood diet. I see food and I eat it!",
  "Why do fathers take an extra pair of socks when they go golfing? In case they get a hole in one!",
  "What do you call a dad who falls through the ice? A pop-sicle!",
  "I only know 25 letters of the alphabet. I don't know y.",
  "How do you organize a space party? You planet!",
  "What do you call a dog that does magic tricks? A Labracadabrador!",
  "Why did the coffee file a police report? It got mugged!",
  "What do you call a fish without eyes? A fsh!",
  "I told my wife she was drawing her eyebrows too high. She looked surprised.",
  "Why don't eggs tell jokes? They'd crack each other up!",
  "What do you call a sleeping dinosaur? A dino-snore!",
  "Dad, can you put my shoes on? No, I don't think they'll fit me.",
  "I'm afraid for the calendar. Its days are numbered.",
  "What did the janitor say when he jumped out of the closet? Supplies!",
  "What do you call cheese that isn't yours? Nacho cheese!",
  "I wouldn't buy anything with velcro. It's a total rip-off.",
  "What time did the man go to the dentist? Tooth hurt-y.",
  "Why did the golfer bring two pairs of pants? In case he got a hole in one!",
  "I used to play piano by ear, but now I use my hands.",
  "What do you call a factory that makes okay products? A satisfactory.",
  "Why is it so hot in the stadium after the game? All the fans left!"
];

function initDadJokes() {
  const jokeBtn = document.getElementById('joke-btn');
  const jokeDisplay = document.getElementById('joke-display');
  const jokeText = document.getElementById('joke-text');
  const jokeCountEl = document.getElementById('joke-count');
  const ratingSection = document.getElementById('joke-rating');
  const stars = document.querySelectorAll('.star-btn');

  let count = 0;
  let lastIndex = -1;

  jokeBtn.addEventListener('click', () => {
    // Shake display for "generating" effect
    jokeDisplay.classList.add('shake');
    
    // Choose random index, ensure not same as last one
    let idx;
    do {
      idx = Math.floor(Math.random() * DAD_JOKES.length);
    } while (idx === lastIndex);
    lastIndex = idx;

    setTimeout(() => {
      jokeDisplay.classList.remove('shake');
      
      // Typewriter effect
      const text = DAD_JOKES[idx];
      jokeText.textContent = '';
      let charIdx = 0;
      
      const interval = setInterval(() => {
        if (charIdx < text.length) {
          jokeText.textContent += text.charAt(charIdx);
          charIdx++;
        } else {
          clearInterval(interval);
        }
      }, 20);

      // Increment count
      count++;
      jokeCountEl.textContent = count;

      // Show rating section
      ratingSection.style.display = 'block';
      // Reset selected stars
      stars.forEach(s => s.classList.remove('selected'));
    }, 400);
  });

  // Handle stars rating feedback
  stars.forEach(star => {
    star.addEventListener('click', (e) => {
      stars.forEach(s => s.classList.remove('selected'));
      star.classList.add('selected');
      const rating = star.getAttribute('data-rating');
      
      let message = "Thanks for voting!";
      if (rating >= 4) {
        message = "Dad approved! Great groaner! 😂";
        createConfetti(15);
      } else {
        message = "Tough crowd! We will try harder. 🤫";
      }
      
      showToast(message);
      setTimeout(() => {
        ratingSection.style.display = 'none';
      }, 1000);
    });
  });
}

/* ═══════════════════════════════════════════════════════════════
   5. MEMORY MATCH GAME
   ═══════════════════════════════════════════════════════════════ */
const MEMORY_EMOJIS = ['🔧', '👔', '🏈', '⛳', '🍖', '🛠️', '🎣', '👨‍👦'];

function initMemoryGame() {
  const grid = document.getElementById('memory-grid');
  const movesCounter = document.getElementById('move-counter');
  const timerDisplay = document.getElementById('timer');
  const pairsFoundDisplay = document.getElementById('pairs-found');
  const resetBtn = document.getElementById('memory-reset');
  
  // Modal stuff
  const modal = document.getElementById('win-modal');
  const modalClose = document.getElementById('modal-close');
  const winStats = document.getElementById('winner-stats');
  const playAgain = document.getElementById('play-again-btn');

  let cards = [];
  let flippedCards = [];
  let moves = 0;
  let matches = 0;
  let timerInterval = null;
  let seconds = 0;
  let gameActive = false;

  function shuffle(array) {
    let currentIdx = array.length, tempValue, randomIdx;
    while (currentIdx !== 0) {
      randomIdx = Math.floor(Math.random() * currentIdx);
      currentIdx -= 1;
      tempValue = array[currentIdx];
      array[currentIdx] = array[randomIdx];
      array[randomIdx] = tempValue;
    }
    return array;
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    seconds = 0;
    timerInterval = setInterval(() => {
      seconds++;
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      timerDisplay.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerInterval);
  }

  function setupCards() {
    grid.innerHTML = '';
    // Duplicate emojis to make pairs
    const emojis = [...MEMORY_EMOJIS, ...MEMORY_EMOJIS];
    const shuffledEmojis = shuffle(emojis);

    cards = shuffledEmojis.map((emoji, index) => {
      const card = document.createElement('div');
      card.classList.add('memory-card');
      card.setAttribute('data-id', index);
      card.setAttribute('data-emoji', emoji);

      card.innerHTML = `
        <div class="card-inner">
          <div class="card-front"></div>
          <div class="card-back">${emoji}</div>
        </div>
      `;

      card.addEventListener('click', () => onCardClicked(card));
      grid.appendChild(card);
      return card;
    });
  }

  function onCardClicked(card) {
    if (!gameActive) {
      gameActive = true;
      startTimer();
    }

    if (flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
      return;
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      moves++;
      movesCounter.textContent = moves;
      checkForMatch();
    }
  }

  function checkForMatch() {
    const [card1, card2] = flippedCards;
    const match = card1.getAttribute('data-emoji') === card2.getAttribute('data-emoji');

    if (match) {
      card1.classList.add('matched');
      card2.classList.add('matched');
      matches++;
      pairsFoundDisplay.textContent = matches;
      flippedCards = [];

      if (matches === MEMORY_EMOJIS.length) {
        stopTimer();
        setTimeout(handleWin, 500);
      }
    } else {
      setTimeout(() => {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        flippedCards = [];
      }, 1000);
    }
  }

  function handleWin() {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const finalTime = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    
    winStats.innerHTML = `
      Completed in <strong>${moves}</strong> moves<br>
      Total Time: <strong>${finalTime}</strong>
    `;

    modal.style.display = 'flex';
    createConfetti(100);
    
    // Blast confetti in waves
    let wave = 0;
    const blastWaves = setInterval(() => {
      if (wave < 3) {
        createConfetti(50);
        wave++;
      } else {
        clearInterval(blastWaves);
      }
    }, 600);
  }

  function resetGame() {
    flippedCards = [];
    moves = 0;
    matches = 0;
    seconds = 0;
    gameActive = false;
    stopTimer();
    movesCounter.textContent = '0';
    pairsFoundDisplay.textContent = '0';
    timerDisplay.textContent = '0:00';
    setupCards();
  }

  resetBtn.addEventListener('click', resetGame);
  playAgain.addEventListener('click', () => {
    modal.style.display = 'none';
    resetGame();
  });
  modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Initialize first game board
  setupCards();
}

/* ═══════════════════════════════════════════════════════════════
   6. DAD QUIZ
   ═══════════════════════════════════════════════════════════════ */
const QUIZ_QUESTIONS = [
  {
    question: "What is the most common Father's Day gift?",
    options: ["Ties", "Tools", "Gift Cards", "Socks"],
    correct: 2,
    funFact: "Gift cards are the most popular item, followed closely by clothing (including ties) and outing events."
  },
  {
    question: "In which country did Father's Day originate?",
    options: ["England", "USA", "Australia", "Germany"],
    correct: 1,
    funFact: "Father's Day was first proposed in Spokane, Washington in 1909 by Sonora Smart Dodd to honor her civil war veteran single father."
  },
  {
    question: "When was Father's Day first celebrated?",
    options: ["1910", "1924", "1900", "1950"],
    correct: 0,
    funFact: "The first Father's Day celebration occurred on June 19, 1910, in the state of Washington."
  },
  {
    question: "What flower is officially associated with Father's Day?",
    options: ["Tulip", "Rose", "Sunflower", "Daisy"],
    correct: 1,
    funFact: "Traditionally, wearing a red rose honors a living father, while a white rose honors a deceased father."
  },
  {
    question: "Which US President signed Father's Day into law as a permanent national holiday?",
    options: ["Woodrow Wilson", "Richard Nixon", "Calvin Coolidge", "Lyndon B. Johnson"],
    correct: 1,
    funFact: "Richard Nixon signed it into law in 1972, making it a nationwide federal holiday on the third Sunday of June."
  },
  {
    question: "Which country celebrates Father's Day on Saint Joseph's Day in March?",
    options: ["Italy", "Japan", "Mexico", "Brazil"],
    correct: 0,
    funFact: "Italy, Spain, and Portugal celebrate Father's Day on March 19th, dedicated to St. Joseph, the patron saint of fathers."
  },
  {
    question: "What percentage of dads say they don't want anything for Father's Day?",
    options: ["25%", "50%", "36%", "12%"],
    correct: 2,
    funFact: "Surveys show about 36% of fathers just want to spend quality time with their kids, asking for 'nothing' else."
  },
  {
    question: "How many dads are estimated to live in the United States?",
    options: ["50 million", "72 million", "90 million", "30 million"],
    correct: 1,
    funFact: "There are approximately 72 million fathers in the United States, including grandfathers and father figures."
  }
];

function initQuiz() {
  const container = document.getElementById('quiz-container');
  const progressBar = document.getElementById('quiz-progress-bar');
  const restartBtn = document.getElementById('quiz-restart');

  let currentIdx = 0;
  let score = 0;

  function loadQuestion() {
    if (currentIdx >= QUIZ_QUESTIONS.length) {
      showResults();
      return;
    }

    const q = QUIZ_QUESTIONS[currentIdx];
    const progressPercent = ((currentIdx) / QUIZ_QUESTIONS.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    container.innerHTML = `
      <div class="quiz-question-number">Question ${currentIdx + 1} of ${QUIZ_QUESTIONS.length}</div>
      <div class="quiz-question">${q.question}</div>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" data-idx="${i}">${opt}</button>
        `).join('')}
      </div>
      <div id="fun-fact-container"></div>
    `;

    // Bind option click
    const options = container.querySelectorAll('.quiz-option');
    options.forEach(opt => {
      opt.addEventListener('click', () => handleAnswer(parseInt(opt.getAttribute('data-idx')), options));
    });
  }

  function handleAnswer(selectedIdx, options) {
    const q = QUIZ_QUESTIONS[currentIdx];
    const factContainer = document.getElementById('fun-fact-container');

    options.forEach(opt => opt.classList.add('disabled'));

    if (selectedIdx === q.correct) {
      options[selectedIdx].classList.add('correct');
      score++;
      createConfetti(10);
    } else {
      options[selectedIdx].classList.add('incorrect');
      options[q.correct].classList.add('correct');
    }

    factContainer.innerHTML = `
      <div class="quiz-fun-fact">
        <strong>💡 Did you know?</strong> ${q.funFact}
      </div>
    `;

    setTimeout(() => {
      currentIdx++;
      loadQuestion();
    }, 3500);
  }

  function showResults() {
    progressBar.style.width = '100%';
    
    let emoji = "🏆";
    let message = "Perfect Score! You are a Father's Day Trivia Grandmaster!";
    
    if (score === QUIZ_QUESTIONS.length) {
      createConfetti(80);
    } else if (score >= 5) {
      emoji = "🥈";
      message = "Great Job! You know your Father's Day facts well.";
    } else {
      emoji = "✏️";
      message = "Keep learning! Trivia is a great way to discover new facts.";
    }

    container.innerHTML = `
      <div class="quiz-results">
        <div class="results-emoji">${emoji}</div>
        <div class="results-score">Score: ${score} / ${QUIZ_QUESTIONS.length}</div>
        <div class="results-message">${message}</div>
      </div>
    `;

    restartBtn.style.display = 'inline-block';
  }

  restartBtn.addEventListener('click', () => {
    currentIdx = 0;
    score = 0;
    restartBtn.style.display = 'none';
    loadQuestion();
  });

  loadQuestion();
}

/* ═══════════════════════════════════════════════════════════════
   7. COUPON BOOK
   ═══════════════════════════════════════════════════════════════ */
const COUPONS_DATA = [
  { id: 'breakfast', icon: '☕', title: 'Breakfast in Bed', desc: 'One morning of relaxation with breakfast served in bed.' },
  { id: 'carwash', icon: '🚗', title: 'Car Wash detailing', desc: 'A thorough inside-and-out car cleaning & polish session.' },
  { id: 'remote', icon: '📺', title: 'TV Remote Rights', desc: 'Full TV control for an entire day — zero complaints allowed.' },
  { id: 'dayoff', icon: '🛋️', title: 'Free Chore Pass', desc: 'A complete day with zero chores or household duties.' },
  { id: 'dinner', icon: '🍕', title: "Dad's Choice Meal", desc: 'Pick any restaurant or meal — your wish is our command.' },
  { id: 'jokes', icon: '🤫', title: 'Unconditional Laughs', desc: 'One hour where everyone laughs at ALL of your jokes, unconditionally.' },
  { id: 'golf', icon: '🏌️', title: 'Dad Outing Day', desc: 'A day at the golf course, hiking trail, or hobby session.' },
  { id: 'sleep', icon: '😴', title: 'Late Sleep In', desc: 'Sleep in as long as you want — we handle all morning tasks.' }
];

function initCoupons() {
  const grid = document.getElementById('coupon-grid');
  if (!grid) return;

  // Retrieve saved coupons from localStorage
  let redeemedList = JSON.parse(localStorage.getItem('redeemedCoupons') || '[]');

  grid.innerHTML = '';

  COUPONS_DATA.forEach(c => {
    const isRedeemed = redeemedList.includes(c.id);

    const couponEl = document.createElement('div');
    couponEl.className = `coupon ${isRedeemed ? 'redeemed' : ''}`;
    couponEl.id = `coupon-${c.id}`;

    couponEl.innerHTML = `
      <div class="coupon-icon">${c.icon}</div>
      <h3 class="coupon-title">${c.title}</h3>
      <p class="coupon-desc">${c.desc}</p>
      <button class="coupon-redeem" ${isRedeemed ? 'disabled' : ''}>
        ${isRedeemed ? 'Redeemed ✓' : 'Redeem Coupon'}
      </button>
      <div class="coupon-stamp">REDEEMED</div>
    `;

    const btn = couponEl.querySelector('.coupon-redeem');
    btn.addEventListener('click', () => {
      redeemCoupon(c.id, couponEl, btn);
    });

    grid.appendChild(couponEl);
  });
}

function redeemCoupon(id, element, button) {
  let redeemedList = JSON.parse(localStorage.getItem('redeemedCoupons') || '[]');
  if (redeemedList.includes(id)) return;

  redeemedList.push(id);
  localStorage.setItem('redeemedCoupons', JSON.stringify(redeemedList));

  element.classList.add('redeemed');
  button.disabled = true;
  button.textContent = 'Redeemed ✓';
  
  createConfetti(35);
  showToast(`Coupon "${element.querySelector('.coupon-title').textContent}" redeemed! 🎉`);
}

/* ═══════════════════════════════════════════════════════════════
   8. LETTER TO DAD
   ═══════════════════════════════════════════════════════════════ */
function initLetter() {
  const textarea = document.getElementById('letter-textarea');
  const charCounter = document.getElementById('char-count');
  const sendBtn = document.getElementById('letter-send');
  const paper = document.getElementById('letter-paper');
  const envelope = document.getElementById('letter-envelope');
  const dateEl = document.getElementById('letter-date');

  if (!textarea) return;

  // Set today's date on the letter
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.textContent = new Date().toLocaleDateString('en-US', options);

  // Load saved letter if exists
  const savedLetter = localStorage.getItem('savedLetter');
  if (savedLetter !== null) {
    textarea.value = savedLetter;
  }
  charCounter.textContent = textarea.value.length;

  // Update char counter
  textarea.addEventListener('input', () => {
    charCounter.textContent = textarea.value.length;
    // Auto save draft to localstorage
    localStorage.setItem('savedLetter', textarea.value);
  });

  sendBtn.addEventListener('click', () => {
    const text = textarea.value.trim();
    if (!text) {
      showToast("Write a nice message before sealing the letter! ❤️");
      return;
    }

    // Disable letter interaction
    textarea.disabled = true;
    sendBtn.disabled = true;

    // Envelope animation
    paper.classList.add('folding');
    
    setTimeout(() => {
      paper.style.display = 'none';
      envelope.classList.add('show');
      
      setTimeout(() => {
        envelope.classList.add('sealed');
        createConfetti(50);
        showToast("Your letter has been sealed with love! 💌");
      }, 800);
    }, 600);
  });
}

/* ═══════════════════════════════════════════════════════════════
   9. TOAST NOTIFICATIONS
   ═══════════════════════════════════════════════════════════════ */
function showToast(message, duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;

  container.appendChild(toast);

  // Trigger reveal transition
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, duration);
}

/* ═══════════════════════════════════════════════════════════════
   10. CONFETTI SYSTEM
   ═══════════════════════════════════════════════════════════════ */
const CONFETTI_COLORS = ['#C9A96E', '#8B2500', '#2C1810', '#FEFCF7', '#7D8471', '#A0522D'];

function createConfetti(count = 50) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    
    // Choose random color
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    piece.style.backgroundColor = color;

    // Setup coordinates for popup style
    const startX = window.innerWidth / 2;
    const startY = window.innerHeight * 0.75;
    
    // Determine random projection target
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 200;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 100; // Project upwards
    const r = Math.random() * 360;

    piece.style.left = `${startX}px`;
    piece.style.top = `${startY}px`;
    
    // CSS Custom props for custom keyframe projection
    piece.style.setProperty('--tx', `${tx}px`);
    piece.style.setProperty('--ty', `${ty}px`);
    piece.style.setProperty('--r', `${r}deg`);

    // Styling properties
    piece.style.width = `${5 + Math.random() * 10}px`;
    piece.style.height = `${5 + Math.random() * 10}px`;
    piece.style.animation = 'confettiPop 1.5s cubic-bezier(0.1, 0.8, 0.3, 1) forwards';

    document.body.appendChild(piece);

    // Clean up particles
    setTimeout(() => piece.remove(), 1500);
  }
}

/* ═══════════════════════════════════════════════════════════════
   11. KONAMI CODE (Easter Egg)
   ═══════════════════════════════════════════════════════════════ */
function initKonamiCode() {
  const code = [
    'ArrowUp', 'ArrowUp', 
    'ArrowDown', 'ArrowDown', 
    'ArrowLeft', 'ArrowRight', 
    'ArrowLeft', 'ArrowRight', 
    'b', 'a'
  ];
  let position = 0;

  document.addEventListener('keydown', (e) => {
    const key = e.key;
    const targetKey = code[position];

    if (key.toLowerCase() === targetKey.toLowerCase()) {
      position++;
      if (position === code.length) {
        // Trigger easter egg
        triggerEasterEgg();
        position = 0;
      }
    } else {
      position = 0;
    }
  });
}

function triggerEasterEgg() {
  showToast("🦸‍♂️ SUPER DAD MODE ACTIVATED! ⚡");
  createConfetti(100);
  
  // Staggered massive confetti storm
  let count = 0;
  const interval = setInterval(() => {
    if (count < 5) {
      createConfetti(60);
      count++;
    } else {
      clearInterval(interval);
    }
  }, 400);

  // Play hero title sparkle effect
  const spans = document.querySelectorAll('.mixed-title span');
  spans.forEach(s => {
    s.style.animation = 'pulse 0.5s infinite';
    setTimeout(() => {
      s.style.animation = '';
    }, 3000);
  });
}
