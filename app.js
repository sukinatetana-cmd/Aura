const menuButton = document.querySelector(".menu-toggle");
const menuDrawer = document.querySelector(".menu-drawer");
const closeButton = document.querySelector(".drawer-close");

if (menuButton && menuDrawer && closeButton) {
  const setMenuOpen = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
    menuDrawer.hidden = !open;
    document.body.classList.toggle("menu-open", open);

    if (open) {
      closeButton.focus();
    } else {
      menuButton.focus();
    }
  };

  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });
  closeButton.addEventListener("click", () => setMenuOpen(false));
  menuDrawer.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
    }
  });
}
