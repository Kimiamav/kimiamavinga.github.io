// La page d'accueil reste volontairement sans framework et compatible GitHub Pages.
document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('vinyl-toggle');
  const label = document.getElementById('vinyl-toggle-label');
  const icon = document.getElementById('vinyl-toggle-icon');
  const year = document.getElementById('footer-year');
  if (year) year.textContent = String(new Date().getFullYear());
  if (!button || !label || !icon) return;

  // Respecter les paramètres d'accessibilité de l'utilisateur.
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pausedByUser = false;
  const updateRotation = () => {
    const paused = pausedByUser || motionPreference.matches;
    document.body.classList.toggle('disc-paused', paused);
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Relancer la rotation du vinyle' : 'Mettre le vinyle en pause');
    label.textContent = paused ? 'Faire tourner le vinyle' : 'Mettre en pause';
    icon.textContent = paused ? '▶' : 'Ⅱ';
  };
  button.addEventListener('click', () => {
    // Si le mouvement a été réduit dans les réglages, le redémarrage reste désactivé.
    if (motionPreference.matches) return;
    pausedByUser = !pausedByUser;
    updateRotation();
  });
  if (motionPreference.addEventListener) motionPreference.addEventListener('change', updateRotation);
  else if (motionPreference.addListener) motionPreference.addListener(updateRotation);
  updateRotation();
  if (motionPreference.matches) {
    button.title = 'Rotation désactivée selon les préférences de mouvement de votre appareil';
  }
});
