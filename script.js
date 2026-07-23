(function () {
  'use strict';

  /* =========================================================
     Generate stars scattered across the upper sky
     ========================================================= */
  const starsContainer = document.getElementById('stars');
  const STAR_COUNT = 140;

  for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement('span');
    const isSparkle = Math.random() < 0.06; // a few larger four-point sparkles
    star.className = 'star' + (isSparkle ? ' star--sparkle' : '');

    const top = Math.random() * 58; // keep stars within the sky band
    const left = Math.random() * 100;
    const size = isSparkle ? 10 + Math.random() * 8 : 1 + Math.random() * 2.4;
    const duration = 2.5 + Math.random() * 3.5;
    const delay = Math.random() * 4;

    star.style.top = top + '%';
    star.style.left = left + '%';
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.animationDuration = duration + 's';
    star.style.animationDelay = delay + 's';

    starsContainer.appendChild(star);
  }

  /* =========================================================
     Generate a pine-forest silhouette from simple CSS triangles
     ========================================================= */
  const forest = document.getElementById('forest');
  const TREE_COUNT = 60;
  const forestColors = ['#2c1a53', '#221345'];

  for (let i = 0; i < TREE_COUNT; i++) {
    const tree = document.createElement('span');
    tree.className = 'tree';

    const halfWidth = 18 + Math.random() * 26;
    const height = 60 + Math.random() * 70;
    const left = (i / TREE_COUNT) * 100 + (Math.random() * 3 - 1.5);
    const color = forestColors[Math.floor(Math.random() * forestColors.length)];

    tree.style.left = left + '%';
    tree.style.borderLeftWidth = halfWidth + 'px';
    tree.style.borderRightWidth = halfWidth + 'px';
    tree.style.borderBottomWidth = height + 'px';
    tree.style.borderBottomColor = color;
    tree.style.zIndex = String(Math.round(height)); // taller/closer trees layer on top

    forest.appendChild(tree);
  }

  /* =========================================================
     Form validation + submit flow
     ========================================================= */
  const form = document.getElementById('enquiryForm');
  const submitBtn = document.getElementById('submitBtn');
  const resetLink = document.getElementById('resetLink');
  const successBanner = document.getElementById('successBanner');

  const validators = {
    fullName: (v) => v.trim().length >= 2,
    mobile: (v) => /^[0-9+\-\s]{7,15}$/.test(v.trim()),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    subject: (v) => v.trim().length >= 3,
    message: (v) => v.trim().length >= 10
  };

  function validateField(fieldEl) {
    const name = fieldEl.dataset.field;
    const input = fieldEl.querySelector('input, textarea');
    const valid = validators[name] ? validators[name](input.value) : true;

    fieldEl.classList.remove('is-invalid');
    void fieldEl.offsetWidth;

    if (!valid) fieldEl.classList.add('is-invalid');
    return valid;
  }

  form.querySelectorAll('.field').forEach((fieldEl) => {
    const input = fieldEl.querySelector('input, textarea');
    input.addEventListener('input', () => fieldEl.classList.remove('is-invalid'));
  });

  resetLink.addEventListener('click', (e) => {
    e.preventDefault();
    form.reset();
    form.querySelectorAll('.field').forEach((f) => f.classList.remove('is-invalid'));
    successBanner.classList.remove('is-visible');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successBanner.classList.remove('is-visible');

    const fields = Array.from(form.querySelectorAll('.field'));
    const allValid = fields.map(validateField).every(Boolean);

    if (!allValid) {
      const firstInvalid = fields.find((f) => f.classList.contains('is-invalid'));
      if (firstInvalid) firstInvalid.querySelector('input, textarea').focus();
      return;
    }

    submitBtn.classList.add('is-loading');

    setTimeout(() => {
      submitBtn.classList.remove('is-loading');
      successBanner.classList.add('is-visible');
      form.reset();
    }, 1200);
  });

})();
