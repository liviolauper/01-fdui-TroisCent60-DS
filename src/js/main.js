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
