// The URL determines the language, even on a first visit without JavaScript.
(() => {
  const picker = document.querySelector('.language');
  const summary = picker.querySelector('summary');

  function preserveSection() {
    for (const link of picker.querySelectorAll('a')) link.hash = location.hash;
  }
  preserveSection();
  window.addEventListener('hashchange', preserveSection);

  picker.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !picker.open) return;
    picker.open = false;
    summary.focus();
  });
  function dismiss(event) {
    if (!picker.contains(event.target)) picker.open = false;
  }
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);
  picker.addEventListener('click', event => {
    if (event.target.closest('a')) picker.open = false;
  });
})();
