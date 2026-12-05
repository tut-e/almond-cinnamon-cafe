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
    document.body.classList.add("no-scroll");
  };

  const closeModal = () => {
    modal.classList.remove("open");
    document.body.classList.remove("no-scroll");
  };

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Закрытие модального окна по клавише Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // Клик по фото в галерее (открытие в высоком разрешении с сохранением пропорций)
  document.querySelectorAll(".gallery-item").forEach((img) => {
    img.addEventListener("click", () => {
      const fullSizeSrc = img.src.replace("w=600", "w=1200");
      openModal(
        `<img src="${fullSizeSrc}" alt="${img.alt}" style="border-radius: 12px; width: auto; max-width: 100%; max-height: 78vh; display: block;">`,
      );
    });
  });

  // Отправка формы бронирования
  const bookingForm = document.getElementById("bookingForm");
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const rawDate = document.getElementById("date").value;
    const formattedDate = rawDate.split("-").reverse().join(".");
    const guests = document.getElementById("guests").value;

    openModal(`
      <div class="modal__message">
        <h3>Столик забронирован!</h3>
        <p>Спасибо, <strong>${name}</strong>! Ждём вас (${guests}) <strong>${formattedDate}</strong>. Мы отправили подтверждение по SMS.</p>
      </div>
    `);
    bookingForm.reset();
  });
});
