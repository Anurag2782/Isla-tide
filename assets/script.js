// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('nav ul');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  }

  // Listings filter (only present on listings page)
  const filterBar = document.querySelector('.filter-bar');
  if (filterBar) {
    const buttons = filterBar.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.postcard[data-type]');
    const countEl = document.querySelector('.results-count');

    function applyFilter(type) {
      let shown = 0;
      cards.forEach(card => {
        const match = type === 'all' || card.dataset.type === type;
        card.classList.toggle('hidden', !match);
        if (match) shown++;
      });
      if (countEl) countEl.textContent = `Showing ${shown} of ${cards.length} listings`;
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilter(btn.dataset.filter);
      });
    });

    applyFilter('all');
  }

  // Contact form validation (front-end only, no backend)
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('.form-row').forEach(row => {
        const field = row.querySelector('input, textarea, select');
        if (!field) return;
        row.classList.remove('invalid');

        if (field.hasAttribute('required') && !field.value.trim()) {
          row.classList.add('invalid');
          valid = false;
          return;
        }
        if (field.type === 'email' && field.value.trim()) {
          const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRe.test(field.value.trim())) {
            row.classList.add('invalid');
            valid = false;
          }
        }
      });

      if (!valid) {
        const firstInvalid = form.querySelector('.form-row.invalid input, .form-row.invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Simulate submission — no backend wired up yet.
      form.classList.add('submitted');
      const success = form.querySelector('.form-success');
      if (success) success.classList.add('visible');
      form.reset();
    });
  }
});
