const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
});
