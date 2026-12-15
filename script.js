// ===== SWIPER =====
const swiper = new Swiper('.priceSwiper', {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  centeredSlides: true,
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  pagination: { el: '.swiper-pagination', clickable: true },
  keyboard: { enabled: true },
  speed: 400,
});

// ===== МОДАЛЬНЫЕ ОКНА =====
const modals = document.querySelectorAll('.modal');
const modalButtons = document.querySelectorAll('.service-btn');
const closeButtons = document.querySelectorAll('.modal-close, .modal-close-btn');

modalButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const modalId = button.getAttribute('data-modal');
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('show');
      document.body.style.overflow = 'hidden';
    }
  });
});

const closeModal = (modal) => {
  modal.classList.remove('show');
  document.body.style.overflow = '';
};

closeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    if (modal) closeModal(modal);
  });
});

modals.forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modals.forEach((modal) => {
      if (modal.classList.contains('show')) closeModal(modal);
    });
  }
});

// ===== КНОПКА НАВЕРХ =====
const backToTopButton = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) backToTopButton.classList.add('show');
  else backToTopButton.classList.remove('show');
});
backToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== КАЛЬКУЛЯТОР СТОИМОСТИ =====
(function initCalculator() {
  const carClassInputs = document.querySelectorAll('input[name="carClass"]');
  const serviceCheckboxes = document.querySelectorAll('#mainServices input[type="checkbox"], #extraServices input[type="checkbox"]');
  const totalEl = document.getElementById('calcTotal');
  const timeEl = document.getElementById('calcTime');
  const countEl = document.getElementById('calcCount');

  if (!totalEl || !timeEl || !countEl) return;

  const formatPrice = (value) => {
    return Math.round(value).toLocaleString('ru-RU') + ' ₽';
  };

  const formatTime = (minutes) => {
    if (minutes < 60) return minutes + ' мин';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `${h} ч ${m} мин` : `${h} ч`;
  };

  function calculate() {
    const selectedCar = document.querySelector('input[name="carClass"]:checked');
    const multiplier = selectedCar ? parseFloat(selectedCar.dataset.mult) : 1;

    let basePrice = 0;
    let baseTime = 0;
    let count = 0;

    serviceCheckboxes.forEach((cb) => {
      if (cb.checked) {
        basePrice += parseFloat(cb.dataset.price || '0');
        baseTime += parseInt(cb.dataset.time || '0', 10);
        count++;
      }
    });

    const totalPrice = basePrice * multiplier;
    totalEl.textContent = formatPrice(totalPrice);
    timeEl.textContent = baseTime > 0 ? formatTime(baseTime) : '—';
    countEl.textContent = count;
  }

  carClassInputs.forEach((input) => input.addEventListener('change', calculate));
  serviceCheckboxes.forEach((cb) => cb.addEventListener('change', calculate));

  calculate();
})();