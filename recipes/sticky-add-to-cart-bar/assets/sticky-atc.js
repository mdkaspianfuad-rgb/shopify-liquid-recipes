// assets/sticky-atc.js
(function() {
  var mainButton = document.querySelector('[name="add"]');
  var stickyBar = document.getElementById('sticky-atc-bar');
  var stickyButton = document.getElementById('sticky-atc-button');
  if (!mainButton || !stickyBar || !stickyButton) return;

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      stickyBar.classList.toggle('is-visible', !entry.isIntersecting);
      stickyBar.setAttribute('aria-hidden', entry.isIntersecting);
    });
  }, { threshold: 0 });
  observer.observe(mainButton);

  // Click the real button so the theme cart logic (drawer, AJAX, redirect) still runs.
  stickyButton.addEventListener('click', function() {
    if (typeof gtag === 'function') {
      gtag('event', 'sticky_atc_click', { event_category: 'CRO' });
    }
    mainButton.click();
  });
})();
