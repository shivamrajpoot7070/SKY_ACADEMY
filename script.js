/* =========================
   script.js - interactions
   ========================= */

/* Simple DOM helpers */
const byId = id => document.getElementById(id);
const q = sel => document.querySelector(sel);

/* NAV toggle for small screens */
const navToggle = byId('navToggle');
const mainNav = byId('mainNav');

navToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

/* Smooth scroll for Learn More button */
const learnMoreBtn = byId('learnMoreBtn');
learnMoreBtn.addEventListener('click', () => {
  document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
});

/* Close mobile nav when clicking a nav link */
document.querySelectorAll('.main-nav a').forEach(a => {
  a.addEventListener('click', () => {
    mainNav.classList.remove('open');
  });
});

/* Contact form behavior - open mail client with prefilled subject/body */
const contactForm = byId('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = encodeURIComponent(byId('name').value.trim());
  const email = encodeURIComponent(byId('email').value.trim());
  const message = encodeURIComponent(byId('message').value.trim());

  // Mailto with subject and body
  const subject = encodeURIComponent(`Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

  // Use mailto to open user's email client
  //window.location.href = `mailto:info@myschool.edu?subject=${subject}&body=${body}`;
  window.location.href = `mailto:shivamrajpoot7070@gmail.com?subject=${subject}&body=${body}`;

});

/* Quiz logic: small interactive game with multiple questions */
(function initializeQuiz(){
  const quizData = [
    {
      q: "When was My School established?",
      options: ["2017", "2019", "2018"],
      answer: "2019",
      hint: "It's in the tagline on the home banner."
    },
    {
      q: "Which value is emphasized by My School?",
      options: ["Curiosity", "Indifference", "Apathy"],
      answer: "Curiosity",
      hint: "Think about learning!"
    },
    {
      q: "Which of these is a school priority?",
      options: ["Holistic development", "Only sports", "Only exams"],
      answer: "Holistic development",
      hint: "The principal's message mentions this."
    }
  ];

  let cur = 0;
  const qEl = byId('quizQuestion');
  const optsWrap = document.querySelector('.quiz-options');
  const resultEl = byId('quizResult');
  const nextBtn = byId('nextQuiz');
  const resetBtn = byId('resetQuiz');

  function renderQuestion() {
    const data = quizData[cur];
    qEl.textContent = data.q;
    optsWrap.innerHTML = '';
    resultEl.textContent = '';
    data.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.type = 'button';
      btn.textContent = opt;
      btn.dataset.answer = opt;
      btn.addEventListener('click', () => {
        if (opt === data.answer) {
          resultEl.style.color = 'green';
          resultEl.textContent = 'Correct! ✅ ' + (data.hint ? data.hint : '');
        } else {
          resultEl.style.color = '#c0392b';
          resultEl.textContent = 'Wrong. ❌ Try again or press Next to continue.';
        }
      });
      optsWrap.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    cur = (cur + 1) % quizData.length;
    renderQuestion();
  });

  resetBtn.addEventListener('click', () => {
    cur = 0;
    renderQuestion();
  });

  // initial render
  renderQuestion();
})();

// Show only the selected event in the gallery
function showEvent(eventId) {
  const events = document.querySelectorAll('.event-gallery');
  events.forEach(ev => {
    if (ev.id === eventId) {
      ev.style.display = 'block';
      ev.scrollIntoView({ behavior: 'smooth' });
    } else {
      ev.style.display = 'none';
    }
  });
}


/* Optional: make header slightly shrink on scroll for nicer UX */
(function headerScrollEffect(){
  const header = document.querySelector('.site-header');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const sc = window.scrollY;
    if (sc > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = sc;
  });
})();
