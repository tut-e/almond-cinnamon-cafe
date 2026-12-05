document.addEventListener("DOMContentLoaded", () => {
  // 1. Бургер-меню
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("active");
    });

    document.querySelectorAll(".nav__link").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("active"));
    });
  }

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
    if (!modal || !modalBody) return;
    modalBody.innerHTML = htmlContent;
    modal.classList.add("open");
    document.body.classList.add("no-scroll");
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.classList.remove("no-scroll");
  };

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // Клик по фото в галерее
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
  if (bookingForm) {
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
  }

  // 4. Мобильная карусель галереи (стрелки + точки)
  // 4. Мобильная карусель галереи (стрелки + точки, старт с 3-го фото)
  const galleryGrid = document.getElementById("galleryGrid");
  const galleryDotsContainer = document.getElementById("galleryDots");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const prevBtn = document.getElementById("galleryPrev");
  const nextBtn = document.getElementById("galleryNext");

  if (galleryGrid && galleryDotsContainer && galleryItems.length) {
    const startIndex = 2; // 0 = 1-е фото, 1 = 2-е, 2 = 3-е фото
    let currentIndex = startIndex;

    const updateDots = (activeIdx) => {
      document.querySelectorAll(".gallery-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === activeIdx);
      });
    };

    const goToSlide = (index, instant = false) => {
      if (index < 0) index = galleryItems.length - 1;
      if (index >= galleryItems.length) index = 0;
      currentIndex = index;

      const targetItem = galleryItems[currentIndex];
      const scrollPosition =
        targetItem.offsetLeft -
        galleryGrid.offsetLeft -
        (galleryGrid.clientWidth - targetItem.offsetWidth) / 2;

      galleryGrid.scrollTo({
        left: scrollPosition,
        behavior: instant ? "auto" : "smooth",
      });

      updateDots(currentIndex);
    };

    galleryDotsContainer.innerHTML = "";
    galleryItems.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.classList.add("gallery-dot");
      dot.setAttribute("aria-label", `Фото ${index + 1}`);
      if (index === startIndex) dot.classList.add("active");

      dot.addEventListener("click", () => goToSlide(index));
      galleryDotsContainer.appendChild(dot);
    });

    // Сразу открываем 3-е изображение при загрузке
    goToSlide(startIndex, true);

    if (prevBtn) {
      prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));
    }

    galleryGrid.addEventListener(
      "scroll",
      () => {
        const scrollCenter =
          galleryGrid.scrollLeft + galleryGrid.clientWidth / 2;

        galleryItems.forEach((item, index) => {
          const itemCenter =
            item.offsetLeft - galleryGrid.offsetLeft + item.offsetWidth / 2;
          if (Math.abs(scrollCenter - itemCenter) < item.offsetWidth / 2) {
            currentIndex = index;
            updateDots(currentIndex);
          }
        });
      },
      { passive: true },
    );
  }
});
