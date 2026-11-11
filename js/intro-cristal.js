// Le cristal reste un lien HTML utilisable même si JavaScript est désactivé.
document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.getElementById('crystal-trigger');
  if (!trigger) return;
  let opening = false;
  trigger.addEventListener('click', (event) => {
    // Respecter les personnes qui préfèrent limiter les animations.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (opening) return;
    opening = true;
    trigger.setAttribute('aria-disabled', 'true');
    document.body.classList.add('is-activating');
    window.setTimeout(() => { window.location.assign(trigger.href); }, 980);
  });
});
