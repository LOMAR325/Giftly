document.addEventListener('DOMContentLoaded', function () {
  const viewport = document.querySelector('.reviews__viewport');
  const list = document.querySelector('.reviews__list');

  if (!viewport || !list) return;

  const slides = list.querySelectorAll('.review-card');
  if (!slides.length) return;

  viewport.classList.add('swiper');
  list.classList.add('swiper-wrapper');
  slides.forEach(slide => slide.classList.add('swiper-slide'));

  if (typeof Swiper === 'undefined') {
    console.warn('Swiper не найден, проверь подключение CDN');
    return;
  }

  const swiper = new Swiper(viewport, {
    loop: true,
    slidesPerView: 3,
    spaceBetween: 70,
    navigation: {
      nextEl: '.reviews__arrow--right',
      prevEl: '.reviews__arrow--left'
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 0,
        centeredSlides: false
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 32,
        centeredSlides: false
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 70,
        centeredSlides: false
      }
    }
  });
});


document.addEventListener('DOMContentLoaded', function () {
    var burger = document.querySelector('.header__burger');
    var menu = document.querySelector('.header__center');

    if (!burger || !menu) return;

    burger.addEventListener('click', function () {
        document.body.classList.toggle('is-menu-open');
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 991.98) {
            document.body.classList.remove('is-menu-open');
        }
    });
});
