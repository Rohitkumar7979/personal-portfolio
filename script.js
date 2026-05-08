const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const year = document.getElementById('year');
const typedText = document.getElementById('typedText');
const cursorGlow = document.querySelector('.cursor-glow');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section');

const roles = ['Frontend Developer', 'Backend Developer', 'Full-Stack Developer', 'Java DSA'];
let roleIndex = 0;

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
    body.classList.add('light-theme');
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    const isLight = body.classList.contains('light-theme');
    themeToggle.innerHTML = isLight
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
});

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
});

setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    typedText.textContent = roles[roleIndex];
}, 1800);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const activateNavOnScroll = () => {
    const scrollPosition = window.scrollY + 120;

    sections.forEach((section) => {
        if (
            scrollPosition >= section.offsetTop &&
            scrollPosition < section.offsetTop + section.offsetHeight
        ) {
            navLinks.forEach((link) => link.classList.remove('active'));
            const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
};

window.addEventListener('scroll', activateNavOnScroll);
activateNavOnScroll();

document.addEventListener('mousemove', (event) => {
    if (!cursorGlow) return;
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    formMessage.textContent = 'Thanks for reaching out! Your message has been captured in this demo portfolio.';
    form.reset();
});

year.textContent = new Date().getFullYear();