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
