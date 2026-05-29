// Инициализация слайдера прайс-листа
const swiper = new Swiper('.priceSwiper', {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  centeredSlides: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  keyboard: {
    enabled: true,
  },
  speed: 400,
});

// ===== МОДАЛЬНЫЕ ОКНА ДЛЯ КАРТОЧЕК УСЛУГ =====
const modals = document.querySelectorAll('.modal');
const modalButtons = document.querySelectorAll('.service-btn');
const closeButtons = document.querySelectorAll('.modal-close, .modal-close-btn');

// Открытие модального окна
modalButtons.forEach(button => {
  button.addEventListener('click', () => {
    const modalId = button.getAttribute('data-modal');
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
  });
});

// Закрытие модального окна
const closeModal = (modal) => {
  modal.classList.remove('show');
  document.body.style.overflow = '';
};

closeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    if (modal) closeModal(modal);
  });
});

// Закрытие при клике на фон (overlay)
modals.forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

// Закрытие по клавише ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modals.forEach(modal => {
      if (modal.classList.contains('show')) closeModal(modal);
    });
  }
});

// ===== КНОПКА "НАВЕРХ" =====
const backToTopButton = document.getElementById('backToTop');

// Показываем кнопку при прокрутке вниз
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopButton.classList.add('show');
  } else {
    backToTopButton.classList.remove('show');
  }
});

// Плавная прокрутка наверх при клике
backToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});