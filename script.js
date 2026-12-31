document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('.copy-btn').forEach((btn) => {
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = btn.dataset.done;
      setTimeout(() => { btn.textContent = label; }, 1800);
    } catch {
      window.location.href = 'mailto:' + btn.dataset.copy;
    }
  });
});

const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.cards .card');
const filterEmpty = document.querySelector('.filter-empty');

/* Carrousel des projets */
const track = document.querySelector('.cards');
const carouselNav = document.querySelector('.carousel-nav');
const [prevBtn, nextBtn] = carouselNav.querySelectorAll('.carousel-btn');

function updateArrows() {
  const max = track.scrollWidth - track.clientWidth;
  carouselNav.hidden = max <= 2;
  prevBtn.disabled = track.scrollLeft <= 2;
  nextBtn.disabled = track.scrollLeft >= max - 2;
}

[prevBtn, nextBtn].forEach((btn) => {
  btn.addEventListener('click', () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: Number(btn.dataset.dir) * (track.clientWidth + gap),
      behavior: reduce ? 'auto' : 'smooth',
    });
  });
});

track.addEventListener('scroll', updateArrows, { passive: true });
window.addEventListener('resize', updateArrows);
updateArrows();

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;
    filterButtons.forEach((b) => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
    let visible = 0;
    projectCards.forEach((card) => {
      const show = cat === 'all' || card.dataset.cat === cat;
      card.hidden = !show;
      if (show) visible++;
    });
    filterEmpty.hidden = visible > 0;
    track.scrollTo({ left: 0, behavior: 'instant' });
    updateArrows();
  });
});
