// MODO OSCURO
const btnTheme = document.getElementById('theme-toggle');
btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// LEER MÁS
const btnRead = document.getElementById('btn-read-more');
const extraBio = document.getElementById('extra-bio');
btnRead.addEventListener('click', () => {
    if (extraBio.style.display === "none") {
        extraBio.style.display = "inline";
        btnRead.innerText = "Leer menos";
    } else {
        extraBio.style.display = "none";
        btnRead.innerText = "Leer más";
    }
});

// FILTRO DE HABILIDADES
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.skill-card');
const countDisplay = document.getElementById('card-count');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        let visibleCount = 0;

        cards.forEach(card => {
            if (category === 'all' || card.classList.contains(category)) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        countDisplay.innerText = visibleCount;
    });
});

// VALIDACIÓN DE FORMULARIO
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    alert(`¡Gracias por tu mensaje, ${nombre}! El formulario se ha enviado correctamente.`);
    this.reset();
});