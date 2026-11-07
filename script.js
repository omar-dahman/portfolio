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
  });
});
