/* CIAH v0.2.0: native disclosures, motion-aware ticker and demo event countdown. */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const disclosureStates = new WeakMap();

function setDisclosure(details, shouldOpen) {
  const previous = disclosureStates.get(details);
  const summary = details.querySelector(':scope > summary');
  const body = details.querySelector(':scope > .ciah-accordion__body');
  if (!summary || !body) return;
  if (!previous && details.open === shouldOpen) return;
  const start = details.getBoundingClientRect().height;
  if (previous) {
    previous.animation.cancel();
    disclosureStates.delete(details);
  }
  details.classList.remove('is-animating', 'is-closing');
  if (reducedMotion.matches || typeof details.animate !== 'function') {
    details.open = shouldOpen;
    body.inert = !shouldOpen;
    return;
  }
  details.open = shouldOpen;
  const end = details.getBoundingClientRect().height;
  // Keep the body rendered until the close finishes; avoid a collapsed-frame flash.
  details.open = true;
  details.classList.toggle('is-closing', !shouldOpen);
  details.classList.add('is-animating');
  body.inert = !shouldOpen;
  const duration = parseFloat(getComputedStyle(details).getPropertyValue('--ciah-motion-disclosure')) || 340;
  const animation = details.animate(
    [{ height: start + 'px' }, { height: end + 'px' }],
    { duration, easing: 'cubic-bezier(.25,.65,.25,1)' }
  );
  const state = { animation, target: shouldOpen };
  disclosureStates.set(details, state);
  animation.onfinish = () => {
    if (disclosureStates.get(details) !== state) return;
    details.open = shouldOpen;
    details.classList.remove('is-animating', 'is-closing');
    body.inert = !shouldOpen;
    disclosureStates.delete(details);
  };
}
document.querySelectorAll('[data-exclusive]').forEach(group => {
  group.querySelectorAll(':scope > details').forEach(details => {
    const summary = details.querySelector(':scope > summary');
    if (!summary) return;
    summary.addEventListener('click', event => {
      event.preventDefault();
      const current = disclosureStates.get(details);
      const next = !(current ? current.target : details.open);
      if (next) group.querySelectorAll(':scope > details').forEach(other => {
        if (other !== details && (disclosureStates.get(other)?.target ?? other.open)) setDisclosure(other, false);
      });
      setDisclosure(details, next);
    });
  });
});

document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => link.closest('details').open = false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') document.querySelectorAll('.mobile-nav[open]').forEach(d => {
    d.open = false;
    d.querySelector('summary').focus();
  });
});

document.querySelectorAll('[data-ticker]').forEach(ticker => {
  const button = ticker.querySelector('[data-ticker-toggle]');
  if (!button) return;
  ticker.classList.add('is-running');
  button.hidden = false;
  button.addEventListener('click', () => {
    const paused = ticker.classList.toggle('is-paused');
    button.setAttribute('aria-pressed', String(paused));
    button.querySelector('[data-ticker-label]').textContent = paused ? 'Reanudar' : 'Pausar';
    button.querySelector('[data-ticker-icon]').textContent = paused ? '▶' : 'Ⅱ';
  });
});

document.querySelectorAll('[data-countdown]').forEach(timer => {
  const timestamp = Date.parse(timer.dataset.countdown);
  const status = timer.parentElement.querySelector('[data-countdown-status]');
  if (!Number.isFinite(timestamp)) return;
  const units = ['days', 'hours', 'minutes', 'seconds'];
  const fields = units.map(unit => timer.querySelector('[data-countdown-' + unit + ']'));
  let interval;
  const render = () => {
    let remaining = Math.max(0, Math.ceil((timestamp - Date.now()) / 1000));
    const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
    fields.forEach((field, i) => { if (field) field.textContent = String(values[i]).padStart(2, '0'); });
    if (remaining === 0) {
      if (status) status.textContent = 'El evento de demostración ha finalizado.';
      if (interval) clearInterval(interval);
      return false;
    }
    return true;
  };
  if (render()) interval = setInterval(render, 1000);
});
