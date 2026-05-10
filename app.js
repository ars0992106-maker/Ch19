// ===== SCROLL PROGRESS & ACTIVE NAV =====
document.addEventListener('DOMContentLoaded', () => {
  const progressBar = document.querySelector('.nav-progress');
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = (scrollTop / docHeight * 100) + '%';
    let current = '';
    sections.forEach(s => {
      if (scrollTop >= s.offsetTop - 200) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  // ===== FADE IN ON SCROLL =====
  const fadeEls = document.querySelectorAll('.fade-in');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  fadeEls.forEach(el => obs.observe(el));

  // ===== ACCORDION =====
  document.querySelectorAll('.accordion-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const isOpen = content.classList.contains('open');
      content.classList.toggle('open');
      const arrow = btn.querySelector('.arrow');
      if (arrow) arrow.textContent = isOpen ? '▸' : '▾';
    });
  });

  // ===== TABS =====
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.tabs-group');
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      group.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const target = group.querySelector('#' + btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
});

// ===== QUIZ SYSTEM =====
function checkQuiz(quizId, answers) {
  const box = document.getElementById(quizId);
  if (!box) return;
  const inputs = box.querySelectorAll('.quiz-input, .quiz-account-input');
  const feedback = box.querySelector('.quiz-feedback');
  let allCorrect = true;

  inputs.forEach(input => {
    const key = input.dataset.key;
    const expected = answers[key];
    if (!expected) return;

    const val = input.value.trim().toLowerCase().replace(/[\s,$]/g, '');
    const exp = String(expected).toLowerCase().replace(/[\s,$]/g, '');

    // Check if it's a number comparison
    const numVal = parseFloat(val);
    const numExp = parseFloat(exp);

    let isCorrect = false;
    if (!isNaN(numVal) && !isNaN(numExp)) {
      isCorrect = numVal === numExp;
    } else {
      // String comparison - check if answer contains expected or vice versa
      isCorrect = val === exp || val.includes(exp) || exp.includes(val);
    }

    input.classList.remove('correct', 'incorrect');
    input.classList.add(isCorrect ? 'correct' : 'incorrect');
    if (!isCorrect) allCorrect = false;
  });

  if (feedback) {
    feedback.classList.remove('success', 'error', 'show');
    feedback.classList.add('show', allCorrect ? 'success' : 'error');
    feedback.textContent = allCorrect
      ? '✓ Perfect! All entries are correct.'
      : '✗ Some entries need fixing. Check the highlighted fields and try again.';
  }
}

function revealAnswer(quizId, answers) {
  const box = document.getElementById(quizId);
  if (!box) return;
  const inputs = box.querySelectorAll('.quiz-input, .quiz-account-input');
  const feedback = box.querySelector('.quiz-feedback');

  inputs.forEach(input => {
    const key = input.dataset.key;
    if (answers[key] !== undefined) {
      input.value = answers[key];
      input.classList.remove('incorrect');
      input.classList.add('correct');
    }
  });

  if (feedback) {
    feedback.classList.remove('success', 'error', 'show');
    feedback.classList.add('show', 'info');
    feedback.textContent = 'Answer revealed. Study the correcting entry carefully, then try a similar question!';
  }
}

// ===== SMOOTH SCROLL =====
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (link) {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
