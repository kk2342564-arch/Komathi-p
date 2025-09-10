// Initialize AOS

AOS.init({ duration: 1000, once: true });

const menuToggle = document.getElementById('menuToggle');

const navMenu = document.getElementById('navMenu');

// Toggle mobile nav

menuToggle.addEventListener('click', () => {

  navMenu.classList.toggle('active');

});

// Close menu when clicking a link

navMenu.querySelectorAll('a').forEach(link => {

  link.addEventListener('click', () => {

    navMenu.classList.remove('active');

  });

});

// Close menu when clicking outside

document.addEventListener('click', (e) => {

  if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {

    navMenu.classList.remove('active');

  }

});