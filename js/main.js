/* =============================================================
   MAIN.JS — Homepage-specific behaviour only.
   Cookie banner, mobile menu, and cart badge are handled by
   components.js which runs on every page.
   ============================================================= */


/* ---------------------------------------------------------------
   NEWSLETTER FORM
   Gives the user visual feedback after submitting.
--------------------------------------------------------------- */
function handleNewsletter(event) {
  event.preventDefault();

  const input  = event.target.querySelector('input');
  const button = event.target.querySelector('button');

  button.textContent      = 'Inscrit !';
  button.style.background = '#4a8a2c';
  button.disabled         = true;
  input.value             = '';
}


/* ---------------------------------------------------------------
   STAT COUNTER ANIMATION
   Fades and slides the stat numbers in when they enter the
   viewport for the first time.
--------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const statNumbers = document.querySelectorAll('.stat__number');

  statNumbers.forEach((el) => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(12px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      statObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  statNumbers.forEach((el) => statObserver.observe(el));


  /* ---------------------------------------------------------------
     SMOOTH SCROLL — hero scroll indicator
  --------------------------------------------------------------- */
  const scrollIndicator = document.getElementById('heroScroll');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const target = document.getElementById('stats') || document.querySelector('.stats-bar');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
});
