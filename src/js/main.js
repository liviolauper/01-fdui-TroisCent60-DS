// Menu burger : ouvre / ferme le header (classe .is-open) avec les boutons [aria-controls="burger-menu"]
const header = document.querySelector(".header");

if (header) {
  header.addEventListener("click", (event) => {
    if (!event.target.closest("[aria-controls='burger-menu']")) return;
    const isOpen = header.classList.toggle("is-open");
    header.querySelector(".header-burger").setAttribute("aria-expanded", isOpen);
  });
}
