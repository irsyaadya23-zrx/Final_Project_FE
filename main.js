window.addEventListener("scroll", function() {
    const navbar = this.document.querySelector("nav");
    const triggerHeight = window.innerHeight * 0.90;

    if (window.scrollY > triggerHeight) {
        navbar.classList.add("solid");
    } else {
        navbar.classList.remove("solid");
    }
});

const speedo = document.getElementById("speedo");
const menu = document.getElementById("menu");

speedo.addEventListener("click", () => {
    menu.classList.toggle("active");
});

document.querySelectorAll(".menu li a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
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