const bouton = document.querySelector('#pioche');
const resultat = document.querySelector('#tirage');
const escales = [...document.querySelectorAll('.escale')];
let precedente = null;

bouton.hidden = false;
bouton.addEventListener('click', () => {
  const choix = escales.filter(escale => escale !== precedente);
  const destination = choix[Math.floor(Math.random() * choix.length)];
  resultat.replaceChildren('Escale tirée · ', destination.cloneNode(true));
  precedente = destination;
});
