// La navigation des dossiers est du vrai HTML; aucun serveur ni framework requis.
document.addEventListener('DOMContentLoaded', () => {
  const motionButtons = [document.getElementById('toggle-motion'), document.getElementById('toggle-motion-mobile')].filter(Boolean);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  function updateMotion() {
    document.body.classList.toggle('motion-paused', paused || reduced.matches);
    for (const b of motionButtons) {
      const isPaused = paused || reduced.matches;
      b.setAttribute('aria-pressed', String(isPaused));
      b.setAttribute('aria-label', isPaused ? 'Faire tourner le vinyle' : 'Mettre le vinyle en pause');
      b.title = isPaused ? 'Relancer le disque' : 'Arrêter le disque';
      if (b.id === 'toggle-motion-mobile') b.textContent = isPaused ? '▶' : '⏸';
    }
  }
  motionButtons.forEach(b => b.addEventListener('click', () => { if(!reduced.matches) paused = !paused; updateMotion(); }));
  if(reduced.addEventListener) reduced.addEventListener('change', updateMotion);
  updateMotion();

  const panel = document.getElementById('search-panel');
  const opener = document.getElementById('open-search');
  const closer = document.getElementById('close-search');
  const field = document.getElementById('search-input');
  const items = Array.from(document.querySelectorAll('.search-results a'));
  const empty = document.getElementById('search-empty');
  const normalize = s => s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const open = () => { panel.hidden = false; opener.setAttribute('aria-expanded','true'); field.value=''; filter(); field.focus(); };
  const close = () => { panel.hidden = true; opener.setAttribute('aria-expanded','false'); opener.focus(); };
  const filter = () => { const term = normalize(field.value.trim()); let shown = 0; for(const item of items) { const match=normalize(item.dataset.terms + ' ' + item.textContent).includes(term); item.hidden=!match; if(match) shown++; } empty.hidden=shown!==0; };
  opener.addEventListener('click', open);
  closer.addEventListener('click', close);
  field.addEventListener('input', filter);
  panel.addEventListener('click', event => { if(event.target === panel) close(); });
  document.addEventListener('keydown', event => { if(event.key === 'Escape' && !panel.hidden) close(); });
});
