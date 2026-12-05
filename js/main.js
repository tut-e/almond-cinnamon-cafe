document.addEventListener("DOMContentLoaded", () => {
  // 1. Бургер-меню
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  burger.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  document.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("active"));
  });

  // 2. Фильтрация меню
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.category;
      menuCards.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 3. Модальное окно (галерея и форма)
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const openModal = (htmlContent) => {
    modalBody.innerHTML = htmlContent;
    modal.classList.add("open");
  };

  const closeModal = () => {
    modal.classList.remove("open");
  };

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Клик по фото в галерее
  document.querySelectorAll(".gallery-item").forEach((img) => {
    img.addEventListener("click", () => {
      openModal(
        `<img src="${img.src}" alt="${img.alt}" style="border-radius: 12px; width: 100%;">`,
      );
    });
  });

  // Отправка формы бронирования
  const bookingForm = document.getElementById("bookingForm");
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const guests = document.getElementById("guests").value;

    openModal(`
      <h3 style="font-size: 1.8rem; margin-bottom: 10px;">Столик забронирован!</h3>
      <p style="color: #7A6862;">Спасибо, <strong>${name}</strong>! Ждём вас (${guests}) ${date}. Мы отправили подтверждение по SMS.</p>
    `);
    bookingForm.reset();
  });
});
