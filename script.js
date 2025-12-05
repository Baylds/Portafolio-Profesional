// =========================================
//  TU CÓDIGO ORIGINAL
// =========================================

// Seleccionamos elementos
const nav = document.getElementById('nav');
const navResponsive = document.querySelector('.nav-responsive');
const iconHamburguesa = navResponsive.querySelector('i');

// Función que muestra u oculta el menú
function mostrarOcultarMenu() {
    nav.classList.toggle('activo');
    // Cambiar ícono de hamburguesa a "X" y viceversa
    if(nav.classList.contains('activo')){
        iconHamburguesa.classList.remove('fa-bars');
        iconHamburguesa.classList.add('fa-x');
    } else {
        iconHamburguesa.classList.remove('fa-x');
        iconHamburguesa.classList.add('fa-bars');
    }
}

// Función para cerrar menú al seleccionar un enlace
function seleccionar() {
    nav.classList.remove('activo');
    iconHamburguesa.classList.remove('fa-x');
    iconHamburguesa.classList.add('fa-bars');
}



// =========================================
//  ANIMACIÓN DE BARRAS DE SKILLS (AGREGADO)
// =========================================

// Detecta cuando la sección skills entra en pantalla
function animarSkills() {
    const skillsSection = document.getElementById('skills');
    const distancia = skillsSection.getBoundingClientRect().top;
    const alturaPantalla = window.innerHeight;

    // Cuando la sección es visible
    if (distancia < alturaPantalla - 100) {

        const barras = document.querySelectorAll('.progreso');

        // Clases de animación en el mismo orden en que aparecen en el HTML
        const clasesAnimaciones = [
            "javascript",      // 45%
            "htmlcss",         // 50%
            "photoshop",       // 95%
            "drupal",          // 30%
            "dedicacion",      // 55%
            "comunicacion",    // 90%
            "trabajo",         // 80%
            "creatividad",     // 90%
            "dedicacion",      // 50%
            "proyect"          // 80%
        ];

        // Agregar las clases para que el CSS anime cada barra
        barras.forEach((barra, index) => {
            barra.classList.add(clasesAnimaciones[index]);
        });

        // Solo ejecutar una vez
        window.removeEventListener("scroll", animarSkills);
    }
}

// Ejecutar cuando haya scroll
window.addEventListener("scroll", animarSkills);
