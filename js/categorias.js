/* =========================================================
   MUNDO TECH - Página de categorías (diseño de Gianmarco Ramos)
   Wireframe 4.4: listado de una categoría con panel lateral,
   banner, "Filtrar / N productos / Ordenar por" y paginación.
   URL: categorias.html?cat=audio  /  categorias.html?cat=audio&sub=audifonos
   ========================================================= */

const POR_PAGINA_CAT = 12;
const estadoCat = { pagina: 1, orden: "relevancia" };

const catActual = buscarCategoria(parametroUrl("cat") || "") || CATEGORIAS[0];
const subActual = buscarSubcategoria(catActual, parametroUrl("sub") || "");

function enlaceCategoria(idCat, idSub) {
    return `categorias.html?cat=${idCat}${idSub ? `&sub=${idSub}` : ""}`;
}

function listaProductos() {
    const lista = PRODUCTOS.filter((p) => p.categoria === catActual.id && (!subActual || p.subcategoria === subActual.id));
    if (estadoCat.orden === "menor") lista.sort((a, b) => a.precio - b.precio);
    else if (estadoCat.orden === "mayor") lista.sort((a, b) => b.precio - a.precio);
    else lista.sort((a, b) => (a.stock === 0) - (b.stock === 0));
    return lista;
}

function textoStockCat(p) {
    if (p.stock === 0) return "Agotado";
    if (p.stock > 10) return "Stock: +10";
    return `Stock: ${p.stock}`;
}

/* Panel lateral: las 6 categorías del brief y las subcategorías de la actual */
function renderCategorias() {
    document.getElementById("lista-categorias").innerHTML = CATEGORIAS.map((cat) => {
        const activa = cat.id === catActual.id;
        let html = `<li><a href="${enlaceCategoria(cat.id)}" class="${activa && !subActual ? "activo" : ""}">${cat.nombre} <span>${activa ? "−" : "+"}</span></a></li>`;
        if (activa) {
            html += cat.subcategorias.map((s) =>
                `<li class="subcategoria"><a href="${enlaceCategoria(cat.id, s.id)}" class="${subActual && subActual.id === s.id ? "activo" : ""}">${s.nombre}</a></li>`
            ).join("");
        }
        return html;
    }).join("");
}

function renderProductos() {
    const lista = listaProductos();
    const totalPaginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA_CAT));
    estadoCat.pagina = Math.min(estadoCat.pagina, totalPaginas);
    const inicio = (estadoCat.pagina - 1) * POR_PAGINA_CAT;

    document.getElementById("total-productos").textContent = `${lista.length} productos`;

    document.getElementById("productos").innerHTML = lista.slice(inicio, inicio + POR_PAGINA_CAT).map((p) => `
                <div class="producto">
                    <a href="${urlProducto(p.codigo)}">${p.imagen ? `<img src="${escapar(p.imagen)}" alt="${escapar(p.nombre)}">` : `<span class="sin-foto">${escapar(p.marca)}</span>`}</a>
                    <h3><a href="${urlProducto(p.codigo)}">${escapar(p.nombre)}</a></h3>
                    <p class="stock">${textoStockCat(p)}</p>
                    <p class="precio">${formatoSoles(p.precio)}${p.precioAnterior ? ` <del>${formatoSoles(p.precioAnterior)}</del>` : ""}</p>
                </div>`).join("");

    let paginas = "";
    for (let i = 1; i <= totalPaginas; i++) {
        paginas += `<a href="#" data-pagina="${i}" class="${i === estadoCat.pagina ? "activo" : ""}">${i}</a>`;
    }
    document.getElementById("paginas").innerHTML = totalPaginas > 1 ? paginas : "";
}

function renderBanner() {
    const titulo = subActual ? subActual.nombre : catActual.nombre;
    document.getElementById("banner-titulo").textContent = titulo.toUpperCase();
    document.title = `${titulo} | MundoTech`;
    const ejemplo = listaProductos().find((p) => p.imagen);
    const img = document.getElementById("banner-imagen");
    if (ejemplo) {
        img.src = ejemplo.imagen;
        img.alt = titulo;
    } else {
        img.hidden = true;
    }
}

document.addEventListener("click", (e) => {
    const enlace = e.target.closest("[data-pagina]");
    if (!enlace) return;
    e.preventDefault();
    estadoCat.pagina = parseInt(enlace.dataset.pagina, 10);
    renderProductos();
    document.getElementById("banner").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("DOMContentLoaded", () => {
    renderCategorias();
    renderBanner();
    renderProductos();

    document.getElementById("orden").addEventListener("change", (e) => {
        estadoCat.orden = e.target.value;
        estadoCat.pagina = 1;
        renderProductos();
    });

    /* "Filtrar" abre el catálogo completo con filtros por marca, precio y stock */
    document.getElementById("btn-filtrar").addEventListener("click", () => {
        location.href = `productos.html#cat=${catActual.id}${subActual ? `&sub=${subActual.id}` : ""}`;
    });

    document.getElementById("contador-carrito").textContent = cantidadEnCarrito();
    const sesion = sesionActual();
    if (sesion) document.getElementById("enlace-sesion").textContent = "Mi cuenta";
});
