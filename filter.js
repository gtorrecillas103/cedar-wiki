// Narrows the cards of a change page by name and by the pressed buttons.
const bar = document.querySelector('.filter');
if (bar) {
  const cards = [...document.querySelectorAll('.cards .card')];
  const search = bar.querySelector('input');
  const buttons = [...bar.querySelectorAll('button')];
  const apply = () => {
    const text = search.value.trim().toLowerCase();
    const wanted = buttons.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.filter);
    let shown = 0;
    for (const card of cards) {
      const tags = card.dataset.tags.split(' ');
      card.hidden = !card.dataset.name.includes(text) || !wanted.every((w) => tags.includes(w));
      if (!card.hidden) shown++;
    }
    bar.querySelector('.count').textContent = shown + ' of ' + cards.length;
  };
  search.addEventListener('input', apply);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
      apply();
    });
  }
  apply();
}
