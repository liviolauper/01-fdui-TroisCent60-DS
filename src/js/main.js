// Menu burger : ouvre / ferme le header (classe .is-open) avec les boutons [aria-controls="burger-menu"]
// Le menu ouvert dépasse sous le header : on mesure ce dépassement (en px) et on le donne à <main> via --burger-menu-overflow
const header = document.querySelector(".header");
const burgerMenu = document.querySelector("#burger-menu");

function updateBurgerOverflow() {
  const isOpen = header.classList.contains("is-open");
  const overflow = isOpen
    ? Math.max(0, Math.ceil(burgerMenu.getBoundingClientRect().bottom - header.getBoundingClientRect().bottom))
    : 0;
  document.documentElement.style.setProperty("--burger-menu-overflow", `${overflow}px`);
}

if (header && burgerMenu) {
  header.addEventListener("click", (event) => {
    if (!event.target.closest("[aria-controls='burger-menu']")) return;
    const isOpen = header.classList.toggle("is-open");
    header.querySelector(".header-burger").setAttribute("aria-expanded", isOpen);
    updateBurgerOverflow();
  });

  window.addEventListener("resize", updateBurgerOverflow);	// changement desktop <-> mobile pendant que le menu est ouvert
}

// Titre mobile de la FAQ (.faq-title-mobile) : ouvre / ferme la liste de questions qu'il contrôle ([aria-controls="id-de-la-liste"])
// La liste est masquée avec l'attribut hidden tant que le titre est fermé (aria-expanded="false")
function setFaqOpen(button, isOpen) {
  button.setAttribute("aria-expanded", isOpen);
  const list = document.getElementById(button.getAttribute("aria-controls"));
  if (list) list.hidden = !isOpen;
}

document.querySelectorAll(".faq-title-mobile").forEach((button) => {
  setFaqOpen(button, button.getAttribute("aria-expanded") === "true");	// état initial : la liste suit le bouton
});

document.addEventListener("click", (event) => {
  const button = event.target.closest(".faq-title-mobile");
  if (!button) return;
  setFaqOpen(button, button.getAttribute("aria-expanded") !== "true");
});

// Carrousel des articles-médias (.homepage-bot) : une carte à la fois avec les boutons précédent / suivant
// La carte actuelle porte la classe .is-current (dans bot.html au chargement) : centrée ici, agrandie et animée par _bot.scss
document.querySelectorAll(".homepage-bot").forEach((carousel) => {
  const list = carousel.querySelector(".homepage-bot-cards");
  const cards = [...list.children];
  let current = Math.max(0, cards.findIndex((card) => card.classList.contains("is-current")));	// 0 = 1re carte, 1 = 2e, etc.
  let listWidth;
  let scrollTimer;

  function setCurrent(index) {
    if (index === current) return;
    list.style.minHeight = `${list.offsetHeight}px`;	// hauteur gardée pendant l'animation : boutons et page ne bougent pas
    current = index;
    cards.forEach((card, cardIndex) => card.classList.toggle("is-current", cardIndex === index));
  }

  // défilement (en px) qui place une carte au centre, limité au début et à la fin de la liste
  function getPosition(index) {
    const cardBox = cards[index].getBoundingClientRect();
    const listBox = list.getBoundingClientRect();
    const offset = cardBox.left + cardBox.width / 2 - (listBox.left + listBox.width / 2);
    const max = list.scrollWidth - list.clientWidth;
    return Math.round(Math.max(0, Math.min(list.scrollLeft + offset, max)));
  }

  function goTo(index, behavior = "auto") {
    setCurrent(index);
    list.scrollTo({ left: getPosition(index), behavior });
  }

  // direction : -1 = précédent, 1 = suivant. Saute les cartes qui ne feraient pas bouger la liste (desktop : 2 positions seulement)
  function step(direction) {
    let index = current + direction;
    while (cards[index] && getPosition(index) === getPosition(current)) index += direction;
    if (cards[index]) goTo(index);	// sinon : déjà au bout
  }

  // après un défilement au doigt : la carte la plus proche du centre devient la carte actuelle
  function updateCurrent() {
    const distances = cards.map((card, index) => Math.abs(getPosition(index) - list.scrollLeft));
    if (distances[current] > 1) setCurrent(distances.indexOf(Math.min(...distances)));
  }

  list.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(updateCurrent, 150);	// 150 ms sans mouvement : défilement terminé
  });

  carousel.querySelector(".homepage-bot-prev").addEventListener("click", (event) => {
    event.preventDefault();	// remplace l'ancre
    step(-1);
  });

  carousel.querySelector(".homepage-bot-next").addEventListener("click", (event) => {
    event.preventDefault();
    step(1);
  });

  // au chargement, puis à chaque changement de largeur : la carte actuelle reste centrée
  new ResizeObserver(() => {
    if (list.clientWidth === listWidth) return;	// seule la hauteur a changé (carte agrandie)
    listWidth = list.clientWidth;
    goTo(current, "instant");
  }).observe(list);
});
