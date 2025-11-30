const jarum = document.getElementById('speedo');
const menu = document.getElementById('menu');
const menuLinks = document.querySelectorAll('.menu a');

jarum.addEventListener('click', () => {
  menu.classList.toggle('on');
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    menu.classList.remove('on');
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

const animatedItems = document.querySelectorAll('.aos');
animatedItems.forEach(el => observer.observe(el));