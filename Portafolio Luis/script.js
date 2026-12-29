// 1. Filtros del portfolio (inicia en Verticales / Reels)
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const tarjetas = document.querySelectorAll(".item-card");

function aplicarFiltro(categoria) {
    tarjetas.forEach((card) => {
        card.classList.toggle("oculto", card.dataset.categoria !== categoria);
    });
}

aplicarFiltro("verticales");

botonesFiltro.forEach((btn) => {
    btn.addEventListener("click", () => {
        botonesFiltro.forEach((b) => b.classList.remove("activo"));
        btn.classList.add("activo");
        aplicarFiltro(btn.dataset.filtro);
    });
});

// 2. Transición difuminada al hacer scroll
const elementosRevelar = document.querySelectorAll(
    ".seccion, .item-card, .servicio-card, .beneficio-card, .herramienta-card, .metrica-card"
);

elementosRevelar.forEach((el, idx) => {
    el.classList.add("revelar");
    el.style.transitionDelay = `${(idx % 4) * 60}ms`;
});

const obsRevelar = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obsRevelar.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1 }
);

elementosRevelar.forEach((el) => obsRevelar.observe(el));

// 3. Barras de skills animadas al entrar en pantalla
const barras = document.querySelectorAll(".skill-relleno");
const seccionSkills = document.querySelector("#skills");

if (seccionSkills && barras.length) {
    const obsSkills = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    barras.forEach((barra) => {
                        barra.style.width = barra.dataset.pct || "80%";
                    });
                    obsSkills.disconnect();
                }
            });
        },
        { threshold: 0.25 }
    );
    obsSkills.observe(seccionSkills);
}

// 4. Píldora activa en el menú superior al hacer scroll
const secciones = document.querySelectorAll("main section[id]");
const enlacesNav = document.querySelectorAll(".nav-links a:not(.nav-cta)");

const obsNav = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                enlacesNav.forEach((a) => {
                    a.classList.toggle("activo", a.getAttribute("href") === `#${id}`);
                });
            }
        });
    },
    { rootMargin: "-35% 0px -55% 0px" }
);

secciones.forEach((sec) => obsNav.observe(sec));

// 5. Resplandor suave del cursor
const resplandor = document.querySelector(".resplandor-cursor");

if (resplandor && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
        "mousemove",
        (e) => {
            resplandor.style.setProperty("--cursor-x", `${e.clientX}px`);
            resplandor.style.setProperty("--cursor-y", `${e.clientY}px`);
        },
        { passive: true }
    );
}