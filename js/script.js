// Mobile navigation, menu filters, footer year and demo reservation form.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Menu category filtering (only runs on menu.html).
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      menuCards.forEach((card) => {
        card.hidden = selected !== "all" && card.dataset.category !== selected;
      });
    });
  });

  // The date field cannot select a date earlier than today.
  const dateInput = document.querySelector("#booking-date");
  if (dateInput) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];
    dateInput.min = localDate;
  }

  // Demo-only form: validates input and displays a confirmation in the browser.
  const reservationForm = document.querySelector("#reservation-form");
  const formMessage = document.querySelector("#form-message");

  if (reservationForm && formMessage) {
    reservationForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!reservationForm.reportValidity()) return;

      const formData = new FormData(reservationForm);
      const guestName = formData.get("name");
      formMessage.textContent =
        `Thank you, ${guestName}! Your demo reservation request is ready. Connect a backend or booking service to receive real reservations.`;
      reservationForm.reset();

      if (dateInput) {
        const today = new Date();
        dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
          .toISOString()
          .split("T")[0];
      }
    });
  }
});
