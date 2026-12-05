<div align="center">
  <img src="assets/readme-banner.svg" alt="Миндаль и Корица — Баннер проекта" width="100%">

<br><br>

  <!-- Бейджи технологий и ссылок -->
  <a href="https://tut-e.github.io/almond-cinnamon-cafe/">
    <img src="https://img.shields.io/badge/Live_Demo-Открыть_сайт-2ea44f?style=for-the-badge" alt="Live Demo">
  </a>
  <a href="https://github.com/tut-e/almond-cinnamon-cafe">
    <img src="https://img.shields.io/badge/GitHub-Исходный_код-181717?style=for-the-badge&logo=github" alt="Repository">
  </a>
  <br>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E" alt="JavaScript">
  <img src="https://img.shields.io/badge/Conventional%20Commits-1.0.0-%23FE5196?style=for-the-badge&logo=conventionalcommits&logoColor=white" alt="Conventional Commits">
</div>

---

## О проекте

**«Миндаль & Корица»** — это современный адаптивный сайт-визитка для локальной кофейни-пекарни, выполненный в мягкой пастельной цветовой гамме. Проект разработан с упором на чистую семантическую верстку, отзывчивый интерфейс (от больших мониторов до смартфонов шириной `320px`) и базовую интерактивность без использования тяжелых фреймворков.

### Демо и исходный код

- **Живое демо (GitHub Pages):** [https://tut-e.github.io/almond-cinnamon-cafe/](https://tut-e.github.io/almond-cinnamon-cafe/)
- **Исходный код:** [https://github.com/tut-e/almond-cinnamon-cafe](https://github.com/tut-e/almond-cinnamon-cafe)

---

## Скриншоты интерфейса

|                            Desktop версия (1440px)                            |                            Mobile версия (375px)                            |
| :---------------------------------------------------------------------------: | :-------------------------------------------------------------------------: |
| <img src="assets/preview-desktop.png" alt="Desktop версия сайта" width="600"> | <img src="assets/preview-mobile.png" alt="Mobile версия сайта" width="220"> |

---

## Основная функциональность

- **Адаптивная навигация:** липкая шапка сайта с плавной прокруткой по якорным ссылкам и выезжающим бургер-меню на мобильных устройствах.
- **Интерактивное меню:** динамическая фильтрация позиций по категориям («Всё меню», «Кофе», «Выпечка») на чистом JavaScript.
- **Адаптивная фотогалерея и карусель:** сетка фотографий на десктопе, которая на мобильных устройствах (`≤ 768px`) превращается в сенсорную карусель (`CSS Scroll Snap`) с зацикленной навигацией по стрелкам, круглыми индикаторами-точками и стартом с центрального слайда.
- **Лайтбокс и модальные окна:** просмотр фотографий в высоком разрешении с сохранением пропорций, блокировка прокрутки заднего фона (`no-scroll`) и закрытие по кнопке, клику вне окна или клавише `Esc`.
- **Форма бронирования столика:** валидация полей (имя, телефон, дата, количество гостей), автоматическое форматирование выбранной даты и вывод модального окна с подтверждением брони.
- **SEO и микроразметка:** настроенные `meta`-теги, Open Graph разметка для корректного отображения превью при отправке ссылки в соцсетях и встроенный SVG-favicon.

---

## Архитектура проекта

```text
almond-cinnamon-cafe/
├── index.html                 # Главная страница, семантическая разметка, SEO и OG-теги
├── css/
│   └── style.css              # Пастельная палитра (CSS Variables), Grid/Flexbox сетки и медиазапросы
├── js/
│   └── main.js                # Логика бургер-меню, фильтрация карточек, модальные окна и обработка формы
├── assets/
│   ├── images/                # Изображения для контента и галереи сайта
│   │   ├── breakfast.jpg      # Фото завтрака
│   │   ├── coffee-shop.jpg    # Фото интерьера кофейни
│   │   ├── croissants.jpg     # Фото круассанов
│   │   ├── hero-coffee.jpg    # Главное фоновое фото (Hero-секция)
│   │   └── making-coffee.jpg  # Фото процесса приготовления кофе
│   ├── favicon.svg            # Векторная иконка сайта
│   ├── og-banner.png          # Баннер для Open Graph (1200x630px)
│   ├── preview-desktop.png    # Скриншот десктопной версии
│   ├── preview-mobile.png     # Скриншот мобильной версии
│   └── readme-banner.svg      # Векторный баннер для документации
├── LICENSE                    # Лицензия проекта
└── README.md                  # Документация проекта
```

---

## Технологический стек

- **HTML5** — семантическая структура документа, доступность (`aria-label`).
- **CSS3** — CSS Custom Properties (переменные), CSS Grid, Flexbox, адаптивная типографика (`clamp()`), медиазапросы под экраны от `320px`.
- **Vanilla JavaScript (ES6+)** — работа с DOM, делегирование событий, управление состоянием модальных окон.
- **Google Fonts** — шрифтовая пара _Cormorant Garamond_ (заголовки) и _Nunito_ (основной текст).
- **Git & GitHub Pages** — контроль версий по стандарту **Conventional Commits** и автоматический хостинг статики.
