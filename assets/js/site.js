/* Native details keep navigation and accordions usable without JavaScript. */
document.querySelectorAll('[data-exclusive]').forEach(group => {
  group.addEventListener('toggle', event => {
    const current = event.target;
    if (!(current instanceof HTMLDetailsElement) || !current.open) return;
    group.querySelectorAll(':scope > details[open]').forEach(item => {
      if (item !== current) item.open = false;
    });
  }, true);
});
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => link.closest('details').open = false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.mobile-nav[open]').forEach(d => { d.open=false; d.querySelector('summary').focus(); });
});
