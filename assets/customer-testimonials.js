document.addEventListener('DOMContentLoaded', function() {
  const sliders = document.querySelectorAll('[data-testimonials-slider]');
  let swipers = new Map();

  const initializeSwiper = (element) => {
    if (!swipers.has(element)) {
      const swiper = new Swiper(element, {
        slidesPerView: 1.2,
        spaceBetween: 20,
        grabCursor: true,
        watchOverflow: true,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        },
        breakpoints: {
          320: {
            slidesPerView: 1.457,
            spaceBetween: 40
          },
          480: {
            slidesPerView: 1.5,
            spaceBetween: 40
          },
          768: {
            slidesPerView: 3.2,
            spaceBetween: 40
          },
          1280: {
            slidesPerView: 4.26,
            spaceBetween: 60
          }
        }
      });
      swipers.set(element, swiper);
    }
  };

  const handleResize = () => {
    sliders.forEach(initializeSwiper);
  };

  // Initialize on load
  handleResize();

  // Re-initialize on resize with debounce
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 250);
  });
});
