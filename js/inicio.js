/* =========================================================
   MUNDO TECH - Página de inicio (diseño de Sebastian Schambaher)
   - Banner principal (carrusel)
   - Lo mejor de Mundo Tech, Categorías favoritas y Lo más vendido
     con los productos reales del catálogo
   - Contador del carrito y distrito de envío en el header
   ========================================================= */

const POR_VISTA = 3;

const SLIDES = [
    { codigo: "MT-038", etiqueta: "Computadoras", texto: "Chip M3 · Hasta 18 h de batería" },
    { codigo: "MT-026", etiqueta: "Gamer", texto: "SSD de 1 TB · Lectora de discos · DualSense" },
    { codigo: "MT-011", etiqueta: "Celulares", texto: "Galaxy AI · Pantalla de 6.2\" a 120 Hz" }
];

/* Lo mejor: productos en oferta con mayor descuento */
const MEJORES = PRODUCTOS.filter((p) => p.precioAnterior && p.stock > 0)
    .sort((a, b) => descuento(b) - descuento(a))
    .slice(0, 12);

/* Lo más vendido (selección del equipo) */
const VENDIDOS = ["MT-012", "MT-002", "MT-035", "MT-008", "MT-024", "MT-027", "MT-044", "MT-031", "MT-050", "MT-016", "MT-013", "MT-048"]
    .map(buscarProducto).filter(Boolean);

/* Categorías favoritas: [categoría, subcategoría] */
const FAVORITAS = [
    ["celulares", "celulares"], ["computadoras", "laptops"], ["electrodomesticos", "televisores"],
    ["gamer", "consolas"], ["audio", "audifonos"], ["smart-home", ""],
    ["celulares", "tablets-smartwatches"], ["audio", "parlantes"], ["electrodomesticos", "cocina"]
];

/* ---------- Plantillas con las clases originales ---------- */
function itemProducto(p) {
    return `
            <div class="better-item">
                <a class="better-image" href="${urlProducto(p.codigo)}">
                    ${p.imagen ? `<img src="${escapar(p.imagen)}" alt="${escapar(p.nombre)}" loading="lazy">` : ""}
                </a>
                <h3 class="better-title"><a href="${urlProducto(p.codigo)}">${escapar(p.nombre)}</a></h3>
                <p class="better-price">${formatoSoles(p.precio)}${p.precioAnterior ? ` <del>${formatoSoles(p.precioAnterior)}</del>` : ""}</p>
                <button class="better-button" data-agregar="${p.codigo}">Agregar Al carrito</button>
            </div>`;
}

function itemCategoria([idCat, idSub]) {
    const cat = buscarCategoria(idCat);
    const sub = buscarSubcategoria(cat, idSub);
    const ejemplo = PRODUCTOS.find((p) => p.categoria === idCat && (!idSub || p.subcategoria === idSub) && p.imagen);
    const enlace = `productos.html#cat=${idCat}${idSub ? `&sub=${idSub}` : ""}`;
    return `
            <a class="categories-item" href="${enlace}">
                <div class="categorie-image">
                    ${ejemplo ? `<img src="${escapar(ejemplo.imagen)}" alt="" loading="lazy">` : ""}
                </div>
                <h3 class="categorie-title">${sub ? sub.nombre : cat.nombre}</h3>
            </a>`;
}

/* ---------- Carrusel genérico de 3 en 3 ---------- */
function crearCarrusel(contenedor, lista, plantilla, clasePie) {
    let pagina = 0;
    const paginas = Math.ceil(lista.length / POR_VISTA);

    function dibujar() {
        const visibles = lista.slice(pagina * POR_VISTA, pagina * POR_VISTA + POR_VISTA);
        let puntos = "";
        for (let i = 0; i < paginas; i++) {
            puntos += `<button type="button" class="button-carrousel ${i === pagina ? "button-carrousel-active" : ""}" data-pagina="${i}" aria-label="Ver grupo ${i + 1}"></button>`;
        }
        contenedor.innerHTML = visibles.map(plantilla).join("") +
            `<footer class="${clasePie}">${puntos}</footer>`;
    }

    contenedor.addEventListener("click", (e) => {
        const punto = e.target.closest("[data-pagina]");
        if (!punto) return;
        pagina = parseInt(punto.dataset.pagina, 10);
        dibujar();
    });

    dibujar();
}

/* ---------- Banner ---------- */
function iniciarBanner() {
    const slides = document.getElementById("banner-slides");
    const puntos = document.getElementById("banner-puntos");
    let actual = 0;
    let temporizador;

    slides.innerHTML = SLIDES.map((s, i) => {
        const p = buscarProducto(s.codigo);
        return `
        <div class="banner-item ${i === 0 ? "banner-item-active" : ""}" aria-hidden="${i !== 0}">
            <p>${s.etiqueta}</p>
            <h2>${escapar(p.nombre)}</h2>
            <p>${s.texto}</p>
            <p class="banner-price">${formatoSoles(p.precio)}${p.precioAnterior ? ` <del>${formatoSoles(p.precioAnterior)}</del>` : ""}</p>
            <a class="banner-button" href="${urlProducto(p.codigo)}">Ver producto</a>
            ${p.imagen ? `<img class="banner-image" src="${escapar(p.imagen)}" alt="${escapar(p.nombre)}">` : ""}
        </div>`;
    }).join("");

    puntos.innerHTML = SLIDES.map((s, i) =>
        `<button type="button" class="button-carrousel ${i === 0 ? "button-carrousel-active" : ""}" data-slide="${i}" aria-label="Ver destacado ${i + 1}"></button>`
    ).join("");

    function mostrar(indice) {
        actual = (indice + SLIDES.length) % SLIDES.length;
        slides.querySelectorAll(".banner-item").forEach((item, i) => {
            item.classList.toggle("banner-item-active", i === actual);
            item.setAttribute("aria-hidden", i !== actual);
        });
        puntos.querySelectorAll("button").forEach((b, i) => b.classList.toggle("button-carrousel-active", i === actual));
    }

    function automatico() {
        clearInterval(temporizador);
        temporizador = setInterval(() => mostrar(actual + 1), 5000);
    }

    puntos.addEventListener("click", (e) => {
        const b = e.target.closest("[data-slide]");
        if (!b) return;
        mostrar(parseInt(b.dataset.slide, 10));
        automatico();
    });

    const banner = document.querySelector(".banner");
    banner.addEventListener("mouseenter", () => clearInterval(temporizador));
    banner.addEventListener("mouseleave", automatico);
    automatico();
}

/* ---------- Header: carrito, sesión y distrito ---------- */
function iniciarHeader() {
    const contador = document.getElementById("contador-carrito");
    const actualizar = () => { contador.textContent = cantidadEnCarrito(); };
    actualizar();
    document.addEventListener("carrito-actualizado", actualizar);

    const sesion = sesionActual();
    if (sesion) document.getElementById("enlace-ingresar").textContent = "Mi cuenta";

    const select = document.getElementById("select-distrito");
    select.innerHTML = DISTRITOS.map((d) => `<option>${d}</option>`).join("");
    select.value = distritoActual();
    select.addEventListener("change", () => guardarDistrito(select.value));
}

/* Agregar al carrito desde las tarjetas */
document.addEventListener("click", (e) => {
    const boton = e.target.closest("[data-agregar]");
    if (!boton) return;
    const resultado = agregarAlCarrito(boton.dataset.agregar, 1);
    const original = "Agregar Al carrito";
    boton.textContent = resultado.ok ? "✓ Agregado" : "Sin stock suficiente";
    boton.disabled = true;
    setTimeout(() => {
        boton.textContent = original;
        boton.disabled = false;
    }, 1500);
});

document.addEventListener("DOMContentLoaded", () => {
    iniciarHeader();
    iniciarBanner();
    crearCarrusel(document.querySelector('[data-carrusel="mejores"]'), MEJORES, itemProducto, "better-footer");
    crearCarrusel(document.querySelector('[data-carrusel="categorias"]'), FAVORITAS, itemCategoria, "categories-footer");
    crearCarrusel(document.querySelector('[data-carrusel="vendidos"]'), VENDIDOS, itemProducto, "better-footer");
});
