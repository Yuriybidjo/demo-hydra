const hamburger = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');
const form = document.querySelector('.contact-form');


if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    // hamburger.classList.toggle('active');
    if (navMenu.classList.contains('open')) {
      hamburger.setAttribute("aria-expanded", "true");
      
    } else {
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
};

// close mobile menu on link click (smooth)
document.querySelectorAll('.nav__menu a').forEach(link => {
  link.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      hamburger.setAttribute("aria-expanded", "false");
    }

    // active link highlight
    document.querySelectorAll('.nav__menu a').forEach(a => a.classList.remove('active'));
    link.classList.add('active');
  });
});

// Contact Form Functional Interactivity

form.addEventListener('submit', (e) => {
  e.preventDefault(); // Stop page reload

  // Basic validation check
  const inputs = form.querySelectorAll('input, textarea');
  let isValid = true;

  inputs.forEach(input => {
    if (input.value.trim() === '') {
      input.parentElement.style.borderColor = 'red'; // Highlight error
      isValid = false;
    } else {
      input.parentElement.style.borderColor = '#fff'; // Reset if fixed
    }
  });

  if (isValid) {
    alert('Welcome to Hydra! Your VR experience is being built.');
    form.reset();
  }
});


/*=============== SWIPER 1 JS ===============*/
let actionCards = new Swiper(".header__action-content", {
  spaceBetween: 40,
  grabCursor: true,
  loop: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 0,
    },

    1024: {
      slidesPerView: 3,
      // spaceBetween: 50,
    },
  },
})

/*=============== SWIPER 2 JS ===============*/

let whyCards = new Swiper(".why__slider-content", {
  slidesPerView: 1,
  spaceBetween: 30,
  grabCursor: true,
  loop: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 30,
    },

    1024: {
      slidesPerView: 3,
      spaceBetween: 40,
    },

    1200: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
  },
});

/*=============== SWIPER 3 JS ===============*/
let techCards = new Swiper(".why__bottom-content", {
  slidesPerView: 1,
  spaceBetween: 30,
  grabCursor: true,
  loop: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 30,
    },

    1024: {
      slidesPerView: 3,
      spaceBetween: 40,
    },

    1200: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
  },
});

/*=============== SWIPER 4 JS ===============*/
let stepsCards = new Swiper(".how__steps-content", {
  slidesPerView: 1,
  spaceBetween: 30,
  grabCursor: true,
  loop: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 30,
    },

    1024: {
      slidesPerView: 3,
      spaceBetween: 40,
    },

    1200: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
  },
});

