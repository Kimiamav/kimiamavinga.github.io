// GitHub Pages est un hébergement statique : ce formulaire prépare un e-mail
// dans la messagerie de la personne, sans prétendre envoyer un message via le site.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const info = new FormData(form);
    const name = `${info.get('prenom')} ${info.get('nom')}`.trim();
    const subject = `Contact depuis le portfolio de Kimia — ${name}`;
    const body = `Bonjour Kimia,\n\n${info.get('message')}\n\n—\n${name}\n${info.get('email')}`;
    window.location.href = `mailto:mavingakimia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
