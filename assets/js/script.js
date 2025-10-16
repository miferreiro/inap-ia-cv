/*=============== CAMBIO DE TEMA (MODO CLARO/OSCURO) ===============*/
const themeButton = document.getElementById('theme-button');
const body = document.body;

// Función para aplicar el tema
const applyTheme = (theme) => {
    body.classList.remove('light-theme', 'dark-theme');
    body.classList.add(theme);
    themeButton.classList.toggle('bx-sun', theme === 'dark-theme');
    themeButton.classList.toggle('bx-moon', theme === 'light-theme');
    localStorage.setItem('selected-theme', theme);
};

// Obtener el tema guardado o el preferido por el sistema
const savedTheme = localStorage.getItem('selected-theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const defaultTheme = savedTheme ? savedTheme : (prefersDark ? 'dark-theme' : 'light-theme');

// Aplicar el tema inicial
applyTheme(defaultTheme);

// Event listener para el botón
themeButton.addEventListener('click', () => {
    const newTheme = body.classList.contains('light-theme') ? 'dark-theme' : 'light-theme';
    applyTheme(newTheme);
});

/*=============== SCROLL SUAVE PARA ANCLAS ===============*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

/*=============== VALIDACIÓN FORMULARIO DE CONTACTO ===============*/
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Aquí iría la lógica de envío (ej. fetch a una API)
    // Por ahora, solo mostramos una alerta y reseteamos
    alert('Mensaje enviado con éxito (simulación).');
    contactForm.reset();
});

/*=============== ANIMACIONES AL HACER SCROLL (STUB) ===============*/
// Para una implementación más robusta, se usaría Intersection Observer
const sections = document.querySelectorAll('.section');

const revealSection = (entries, observer) => {
    const [entry] = entries;
    if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
    }
};

const sectionObserver = new IntersectionObserver(revealSection, {
    root: null,
    threshold: 0.15,
});

sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    sectionObserver.observe(section);
});
