// intersection observer for reveals
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.18 });
revealEls.forEach(el => io.observe(el));

// simple counter animation for stats
const counters = document.querySelectorAll('.stat-box .num');
let countersStarted = false;

function animateCounters() {
  counters.forEach(el => {
    const target = +el.getAttribute('data-target');
    const duration = 1200; // ms
    const start = 0;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(start + (target - start) * progress);
      el.textContent = value.toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// trigger counters when stats section is visible
const statsSection = document.querySelector('.impact-stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        animateCounters();
      }
    });
  }, { threshold: 0.25 });
  statsObserver.observe(statsSection);
}

console.log('About page ready.');
