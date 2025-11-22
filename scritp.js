
// Set current year
document.getElementById('year').innerText = new Date().getFullYear();

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    themeToggle.innerText = isLight ? '🌙' : '☀️';
});

// Mobile menu (simple)
// Mobile menu (simple)
const openMenu = document.getElementById('openMenu');
const nav = document.querySelector('nav.nav');

openMenu.addEventListener('click', (e) => {
    e.stopPropagation();

    if (nav.style.display === 'flex') {
        nav.style.display = '';
    } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.right = '20px';
        nav.style.top = '72px';
        nav.style.background = 'var(--card)';
        nav.style.padding = '12px';
        nav.style.borderRadius = '10px';
        nav.style.boxShadow = '0 10px 30px rgba(2,6,23,0.6)';
    }
});

// Cerrar al hacer clic fuera
document.addEventListener('click', (e) => {
    if (
        nav.style.display === 'flex' &&
        !nav.contains(e.target) &&
        !openMenu.contains(e.target)
    ) {
        nav.style.display = '';
    }
});

// Cerrar al hacer clic en un enlace
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.style.display = '';
    });
});

// 🔥 Resetear menú al regresar a escritorio
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        nav.style.display = '';
        nav.style.flexDirection = '';
        nav.style.position = '';
        nav.style.right = '';
        nav.style.top = '';
        nav.style.background = '';
        nav.style.padding = '';
        nav.style.borderRadius = '';
        nav.style.boxShadow = '';
    }
});


// Modal for projects
function openModal(el) {
    const title = el.getAttribute('data-title') || 'Proyecto';
    const desc = el.getAttribute('data-desc') || '';
    const demo = el.getAttribute('data-demo') || '#';
    const repo = el.getAttribute('data-repo') || '#'; // <-- AQUÍ

    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalSub').innerText = desc;
    document.getElementById('modalBody').innerHTML = `
        <p style="color:var(--muted)">${desc}</p>
        <div style="margin-top:12px; display:flex; gap:12px;">
          
          <a class="btn btn-primary" href="#" onclick="openRepo(event, '${repo}')">Repositorio</a>
        </div>
      `;
    const modal = document.getElementById('modal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

document.getElementById('modalClose').addEventListener('click', () => {
    const modal = document.getElementById('modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
});

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        e.currentTarget.classList.remove('open');
    }
});

function openRepo(e, repoUrl) {
    e.preventDefault();
    window.open(repoUrl, "_blank");
}

    var typed = new Typed(".typed", {
        strings: ["Ismael P."],
        typeSpeed: 70,
        backSpeed: 50,
        loop: true
    });


