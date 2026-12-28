const menuButton = document.querySelector(".menu-toggle");
const menuPanel = document.querySelector("#site-menu");

const setMenuOpen = (open) => {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
  menuPanel.hidden = !open;
  document.body.classList.toggle("menu-open", open);

  if (open) {
    menuPanel.querySelector("a")?.focus();
  } else {
    menuButton.focus();
  }
};

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

menuPanel.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
  }
});

document.querySelector("#project-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const fields = [
    ["Ім’я", formData.get("name")],
    ["E-mail", formData.get("email")],
    ["Телефон", formData.get("phone")],
    ["Проєкт", formData.get("project") || "Не вказано"],
  ];
  const body = fields.map(([label, value]) => `${label}: ${value}`).join("\n");
  const subject = encodeURIComponent("Запит на розробку сайту — KONTUR");
  const message = encodeURIComponent(body);

  document.querySelector("#form-note").textContent =
    "Поштовий клієнт відкриється окремо. Перевірте дані й натисніть «Надіслати» у ньому.";
  window.location.href = `mailto:sukinatetana@gmail.com?subject=${subject}&body=${message}`;
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
