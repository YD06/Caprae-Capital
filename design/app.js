// Basic SPA-like navigation for prototype
(function () {
  const screens = document.querySelectorAll('.screen');
  const navButtons = document.querySelectorAll('[data-screen-target]');

  function activate(target) {
    screens.forEach(s => s.classList.remove('is-active'));
    const el = document.querySelector(`.screen[data-screen="${target}"]`);
    if (el) el.classList.add('is-active');

    document.querySelectorAll('.nav__item').forEach(btn => btn.classList.remove('is-active'));
    document.querySelectorAll(`.nav__item[data-screen-target="${target}"]`).forEach(btn => btn.classList.add('is-active'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const target = btn.getAttribute('data-screen-target');
      if (!target) return;
      activate(target);
    });
  });

  // Selectable chips toggle
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip--selectable');
    if (chip) {
      if (chip.parentElement?.classList.contains('chips')) {
        // Single select group if chips under .chips without multi class
        if (!chip.parentElement.classList.contains('is-multi')) {
          chip.parentElement.querySelectorAll('.chip--selectable').forEach(c => c.classList.remove('is-selected'));
        }
      }
      chip.classList.toggle('is-selected');
    }

    const seg = e.target.closest('.segmented__item');
    if (seg && seg.parentElement?.classList.contains('segmented')) {
      seg.parentElement.querySelectorAll('.segmented__item').forEach(i => i.classList.remove('is-selected'));
      seg.classList.add('is-selected');
    }
  });

  // Print to PDF helper
  const printBtn = document.getElementById('print-pdf');
  if (printBtn) printBtn.addEventListener('click', () => window.print());
})();