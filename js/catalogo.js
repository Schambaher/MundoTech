/* =========================================================
   MUNDO TECH - Página de productos (Tienda / Catálogo)
   (necesita productos.js, tienda.js y cabecera.js antes)
   ---------------------------------------------------------
   - Panel lateral de categorías y filtros
   - Filtrar y ordenar, paginación
   - Vista rápida (modal)

   La categoría, subcategoría, búsqueda y marca se leen del hash
   o de la URL, así otras páginas pueden enlazar:
     productos.html#cat=audio
     productos.html#cat=audio&sub=audifonos
     productos.html#q=iphone      productos.html?q=iphone
     productos.html#marca=Apple
   ========================================================= */

const POR_PAGINA = 12;

const estado = {
    cat: "",
    sub: "",
    q: "",
    marcas: [],
    min: null,
    max: null,
    soloStock: false,
    soloOferta: false,
    orden: "relevancia",
    pagina: 1
};

const $ = (selector) => document.querySelector(selector);

const dom = {
    migas: $("#migas"),
    panelLateral: $("#panel-lateral"),
    arbol: $("#arbol-categorias"),
    formFiltros: $("#form-filtros"),
    filtroMarcas: $("#filtro-marcas"),
    precioMin: $("#precio-min"),
    precioMax: $("#precio-max"),
    soloStock: $("#solo-stock"),
    soloOferta: $("#solo-oferta"),
    btnLimpiar: $("#btn-limpiar"),
    btnFiltrar: $("#btn-filtrar"),
    btnCerrarPanel: $("#btn-cerrar-panel"),
    velo: $("#velo"),
    resultados: $("#resultados"),
    bannerEtiqueta: $("#banner-etiqueta"),
    titulo: $("#titulo-categoria"),
    descripcion: $("#descripcion-categoria"),
    bannerIcono: $("#banner-icono"),
    chipsSub: $("#chips-subcategorias"),
    total: $("#total-productos"),
    selectOrden: $("#select-orden"),
    filtrosActivos: $("#filtros-activos"),
    grilla: $("#grilla-productos"),
    sinResultados: $("#sin-resultados"),
    btnVerTodo: $("#btn-ver-todo"),
    paginacion: $("#paginacion"),
    modal: $("#modal"),
    modalContenido: $("#modal-contenido")
};

/* =========================================================
   URL: hash o parámetros (?q=)
   ========================================================= */
function leerHash() {
    const origen = location.hash.length > 1 ? location.hash.slice(1) : location.search.slice(1);
    const parametros = new URLSearchParams(origen);
    const cat = buscarCategoria(parametros.get("cat") || "");
    const sub = buscarSubcategoria(cat, parametros.get("sub") || "");

    estado.cat = cat ? cat.id : "";
    estado.sub = sub ? sub.id : "";
    estado.q = (parametros.get("q") || "").trim();
    estado.marcas = (parametros.get("marca") || "").split(",").filter(Boolean);
    estado.pagina = 1;
}

function crearHash(datos) {
    const parametros = new URLSearchParams();
    if (datos.cat) parametros.set("cat", datos.cat);
    if (datos.sub) parametros.set("sub", datos.sub);
    if (datos.q) parametros.set("q", datos.q);
    if (datos.marcas && datos.marcas.length) parametros.set("marca", datos.marcas.join(","));
    return "#" + (parametros.toString() || "todos");
}

function irA(datos) {
    const nuevo = crearHash(datos);
    if (location.hash === nuevo) {
        leerHash();
        render();
    } else {
        location.hash = nuevo;
    }
}

/* La llama cabecera.js al enviar el buscador del header */
function buscarEnCatalogo(consulta) {
    irA({ q: consulta.trim() });
}

/* =========================================================
   FILTRADO Y ORDEN
   ========================================================= */
function productosBase() {
    return PRODUCTOS.filter((p) => {
        if (estado.cat && p.categoria !== estado.cat) return false;
        if (estado.sub && p.subcategoria !== estado.sub) return false;
        if (estado.q && !coincideBusqueda(p, estado.q)) return false;
        return true;
    });
}

function productosFiltrados() {
    return productosBase().filter((p) => {
        if (estado.marcas.length && !estado.marcas.includes(p.marca)) return false;
        if (estado.min !== null && p.precio < estado.min) return false;
        if (estado.max !== null && p.precio > estado.max) return false;
        if (estado.soloStock && p.stock === 0) return false;
        if (estado.soloOferta && !p.precioAnterior) return false;
        return true;
    });
}

function ordenar(lista) {
    const copia = lista.slice();
    switch (estado.orden) {
        case "precio-asc": return copia.sort((a, b) => a.precio - b.precio);
        case "precio-desc": return copia.sort((a, b) => b.precio - a.precio);
        case "descuento": return copia.sort((a, b) => descuento(b) - descuento(a));
        case "nombre": return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
        case "stock": return copia.sort((a, b) => b.stock - a.stock);
        default: return copia.sort((a, b) => (a.stock === 0) - (b.stock === 0));
    }
}

/* =========================================================
   DIBUJO
   ========================================================= */
function render() {
    const cat = buscarCategoria(estado.cat);
    const sub = buscarSubcategoria(cat, estado.sub);

    renderMigas(cat, sub);
    renderBanner(cat, sub);
    renderChipsSubcategorias(cat);
    renderArbol();
    renderFiltroMarcas();
    sincronizarControles();

    const lista = ordenar(productosFiltrados());
    const totalPaginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
    if (estado.pagina > totalPaginas) estado.pagina = totalPaginas;

    const inicio = (estado.pagina - 1) * POR_PAGINA;
    const pagina = lista.slice(inicio, inicio + POR_PAGINA);

    dom.total.innerHTML = lista.length === 1
        ? "1 producto"
        : `${lista.length} productos` + (lista.length > POR_PAGINA
            ? ` <span>· mostrando ${inicio + 1}-${inicio + pagina.length}</span>` : "");

    renderFiltrosActivos();
    dom.grilla.innerHTML = pagina.map(tarjetaHTML).join("");
    dom.sinResultados.hidden = lista.length > 0;
    renderPaginacion(totalPaginas);

    const partes = [sub && sub.nombre, cat && cat.nombre].filter(Boolean);
    document.title = (estado.q ? `"${estado.q}"` : partes.join(" - ") || "Productos") + " | Mundo Tech";
}

function renderMigas(cat, sub) {
    let html = `<li><a href="index.html">Inicio</a></li><li><a href="#todos">Tienda</a></li>`;
    if (cat) {
        html += sub
            ? `<li><a href="${crearHash({ cat: cat.id })}">${cat.nombre}</a></li><li>${sub.nombre}</li>`
            : `<li>${cat.nombre}</li>`;
    } else if (estado.q) {
        html += `<li>Búsqueda</li>`;
    } else {
        html += `<li>Todos los productos</li>`;
    }
    dom.migas.innerHTML = html;
}

function renderBanner(cat, sub) {
    let etiqueta = "Tienda";
    let titulo = "Todos los productos";
    let descripcion = "Tecnología original de marcas verificadas, con garantía y envío a todo Lima.";
    let icono = "fa-th-large";

    if (estado.q) {
        etiqueta = "Búsqueda";
        titulo = `Resultados para “${escapar(estado.q)}”`;
        descripcion = cat ? `Dentro de ${cat.nombre}.` : "En todo el catálogo de Mundo Tech.";
        icono = "fa-search";
    } else if (cat) {
        etiqueta = sub ? cat.nombre : "Categoría";
        titulo = sub ? sub.nombre : cat.nombre;
        descripcion = cat.descripcion;
        icono = sub ? sub.icono : cat.icono;
    } else if (estado.marcas.length === 1) {
        etiqueta = "Marca verificada";
        titulo = escapar(estado.marcas[0]);
        descripcion = "Productos originales con garantía y respaldo directo de la marca.";
        icono = "fa-certificate";
    }

    dom.bannerEtiqueta.textContent = etiqueta;
    dom.titulo.innerHTML = titulo;
    dom.descripcion.textContent = descripcion;
    dom.bannerIcono.className = `fas ${icono} banner-icono`;
}

function renderChipsSubcategorias(cat) {
    if (!cat || cat.subcategorias.length === 0) {
        dom.chipsSub.innerHTML = "";
        return;
    }
    const todas = `<li><a href="${crearHash({ cat: cat.id })}" class="${estado.sub ? "" : "activo"}"><i class="fas fa-th-large"></i> Todo ${cat.nombre}</a></li>`;
    dom.chipsSub.innerHTML = todas + cat.subcategorias.map((s) => `
        <li>
            <a href="${crearHash({ cat: cat.id, sub: s.id })}" class="${estado.sub === s.id ? "activo" : ""}">
                <i class="fas ${s.icono}"></i> ${s.nombre}
            </a>
        </li>`).join("");
}

function renderArbol() {
    const abiertas = new Set(Array.from(dom.arbol.querySelectorAll(".cat-item.abierto")).map((li) => li.dataset.cat));
    if (estado.cat) abiertas.add(estado.cat);

    let html = `
        <li class="cat-item">
            <div class="cat-fila">
                <a href="#todos" class="cat-enlace ${!estado.cat ? "activo" : ""}">
                    <i class="fas fa-th-large"></i> Todos <small>${PRODUCTOS.length}</small>
                </a>
            </div>
        </li>`;

    CATEGORIAS.forEach((cat) => {
        const cantidad = PRODUCTOS.filter((p) => p.categoria === cat.id).length;
        const tieneSubs = cat.subcategorias.length > 0;
        const abierta = tieneSubs && abiertas.has(cat.id);

        html += `
        <li class="cat-item ${abierta ? "abierto" : ""}" data-cat="${cat.id}">
            <div class="cat-fila">
                <a href="${crearHash({ cat: cat.id })}" class="cat-enlace ${estado.cat === cat.id && !estado.sub ? "activo" : ""}">
                    <i class="fas ${cat.icono}"></i> ${cat.nombre} <small>${cantidad}</small>
                </a>
                ${tieneSubs ? `
                <button type="button" class="btn-desplegar" aria-expanded="${abierta}" aria-label="Ver subcategorías de ${cat.nombre}">
                    <i class="fas fa-plus"></i>
                </button>` : `<span class="btn-desplegar"></span>`}
            </div>
            ${tieneSubs ? `
            <ul class="sub-lista">
                ${cat.subcategorias.map((s) => {
                    const n = PRODUCTOS.filter((p) => p.categoria === cat.id && p.subcategoria === s.id).length;
                    const activa = estado.cat === cat.id && estado.sub === s.id;
                    return `<li><a href="${crearHash({ cat: cat.id, sub: s.id })}" class="sub-enlace ${activa ? "activo" : ""}">${s.nombre} <small>${n}</small></a></li>`;
                }).join("")}
            </ul>` : ""}
        </li>`;
    });

    dom.arbol.innerHTML = html;
}

function renderFiltroMarcas() {
    const conteo = {};
    productosBase().forEach((p) => { conteo[p.marca] = (conteo[p.marca] || 0) + 1; });
    estado.marcas.forEach((m) => { if (!(m in conteo)) conteo[m] = 0; });

    const marcas = Object.keys(conteo).sort((a, b) => a.localeCompare(b, "es"));
    dom.filtroMarcas.innerHTML = marcas.length
        ? marcas.map((m) => `
            <label class="check">
                <input type="checkbox" value="${escapar(m)}" ${estado.marcas.includes(m) ? "checked" : ""}>
                <span>${escapar(m)}</span>
                <small>${conteo[m]}</small>
            </label>`).join("")
        : `<p class="check">Sin marcas disponibles</p>`;
}

function sincronizarControles() {
    const input = document.getElementById("input-busqueda");
    if (input) input.value = estado.q;
    dom.precioMin.value = estado.min !== null ? estado.min : "";
    dom.precioMax.value = estado.max !== null ? estado.max : "";
    dom.soloStock.checked = estado.soloStock;
    dom.soloOferta.checked = estado.soloOferta;
    dom.selectOrden.value = estado.orden;
}

function renderFiltrosActivos() {
    const chips = [];
    if (estado.q) chips.push({ tipo: "q", texto: `Búsqueda: "${escapar(estado.q)}"` });
    estado.marcas.forEach((m) => chips.push({ tipo: "marca", valor: m, texto: escapar(m) }));
    if (estado.min !== null || estado.max !== null) {
        const desde = estado.min !== null ? formatoSoles(estado.min) : "S/ 0";
        const hasta = estado.max !== null ? formatoSoles(estado.max) : "más";
        chips.push({ tipo: "precio", texto: `${desde} - ${hasta}` });
    }
    if (estado.soloStock) chips.push({ tipo: "stock", texto: "Con stock" });
    if (estado.soloOferta) chips.push({ tipo: "oferta", texto: "En oferta" });

    dom.filtrosActivos.innerHTML = chips.length === 0 ? "" : chips.map((c) => `
        <li>
            <button type="button" data-quitar="${c.tipo}" data-valor="${escapar(c.valor || "")}" aria-label="Quitar filtro ${c.texto}">
                ${c.texto} <i class="fas fa-times"></i>
            </button>
        </li>`).join("") +
        (chips.length > 1 ? `<li><button type="button" class="limpiar-todo" data-quitar="todo">Limpiar todo</button></li>` : "");
}

function renderPaginacion(totalPaginas) {
    if (totalPaginas <= 1) {
        dom.paginacion.innerHTML = "";
        return;
    }
    const actual = estado.pagina;
    let html = `<button type="button" data-pagina="${actual - 1}" ${actual === 1 ? "disabled" : ""} aria-label="Página anterior"><i class="fas fa-chevron-left"></i></button>`;
    for (let i = 1; i <= totalPaginas; i++) {
        const visible = i === 1 || i === totalPaginas || Math.abs(i - actual) <= 1;
        if (visible) {
            html += `<button type="button" data-pagina="${i}" ${i === actual ? 'aria-current="page"' : ""}>${i}</button>`;
        } else if (i === 2 || i === totalPaginas - 1) {
            html += `<span class="puntos">…</span>`;
        }
    }
    html += `<button type="button" data-pagina="${actual + 1}" ${actual === totalPaginas ? "disabled" : ""} aria-label="Página siguiente"><i class="fas fa-chevron-right"></i></button>`;
    dom.paginacion.innerHTML = html;
}

function subirAResultados() {
    const tope = dom.resultados.getBoundingClientRect().top;
    const cabecera = document.querySelector(".cabecera");
    const alto = cabecera ? cabecera.offsetHeight : 0;
    if (tope < alto) window.scrollTo({ top: window.scrollY + tope - alto - 16 });
}

/* =========================================================
   VISTA RÁPIDA (modal)
   ========================================================= */
let elementoAnterior = null;

function abrirModal(codigo) {
    const p = buscarProducto(codigo);
    if (!p) return;

    const cat = buscarCategoria(p.categoria);
    const sub = buscarSubcategoria(cat, p.subcategoria);
    const agotado = p.stock === 0;
    const ahorro = p.precioAnterior ? p.precioAnterior - p.precio : 0;

    dom.modalContenido.innerHTML = `
        <div class="modal-imagen ${p.imagen ? "con-foto" : ""}">
            <span class="insignias">
                ${p.precioAnterior ? `<span class="insignia insignia-oferta">-${descuento(p)}%</span>` : ""}
                ${agotado ? `<span class="insignia insignia-agotado">Agotado</span>` : ""}
            </span>
            ${imagenProducto(p)}
        </div>
        <div class="modal-info">
            <span class="verificada"><i class="fas fa-check-circle"></i> Marca verificada · ${escapar(p.marca)}</span>
            <h2 id="modal-titulo">${escapar(p.nombre)}</h2>
            <p class="modal-codigo">Código: ${p.codigo} · ${cat.nombre}${sub ? " / " + sub.nombre : ""}</p>
            <p class="modal-descripcion">${escapar(p.descripcion)}</p>
            ${preciosHTML(p)}
            ${ahorro ? `<span class="ahorro">Ahorras ${formatoSoles(ahorro)}</span>` : ""}
            ${textoStock(p)}
            <ul class="datos-envio">
                <li><i class="fas fa-truck"></i> <span>${agotado ? "Sin stock por el momento" : escapar(textoEnvio(distritoActual()))}</span></li>
                <li><i class="fas fa-shield-alt"></i> <span>Garantía oficial de la marca</span></li>
                <li><i class="fas fa-undo-alt"></i> <span>Cambios y devoluciones hasta 7 días</span></li>
            </ul>
            ${agotado ? `
            <button type="button" class="btn btn-naranja" disabled style="width:100%">Producto agotado</button>` : `
            <div class="cantidad">
                <span>Cantidad</span>
                <div class="selector-cantidad">
                    <button type="button" data-cantidad="-1" aria-label="Quitar uno"><i class="fas fa-minus"></i></button>
                    <output id="valor-cantidad">1</output>
                    <button type="button" data-cantidad="1" aria-label="Agregar uno"><i class="fas fa-plus"></i></button>
                </div>
            </div>
            <div class="modal-botones">
                <button type="button" class="btn btn-naranja" data-comprar="${p.codigo}">Comprar ahora</button>
                <button type="button" class="btn btn-borde" data-agregar-modal="${p.codigo}"><i class="fas fa-cart-plus"></i> Agregar al carrito</button>
            </div>`}
            <a class="ver-ficha" href="${urlProducto(p.codigo)}">Ver ficha completa del producto <i class="fas fa-arrow-right"></i></a>
        </div>`;

    dom.modal.dataset.codigo = p.codigo;
    actualizarBotonesCantidad();

    elementoAnterior = document.activeElement;
    dom.modal.hidden = false;
    document.body.style.overflow = "hidden";
    dom.modal.querySelector(".modal-cerrar").focus();
}

function cerrarModal() {
    if (dom.modal.hidden) return;
    dom.modal.hidden = true;
    document.body.style.overflow = "";
    if (elementoAnterior) elementoAnterior.focus();
}

function cantidadModal() {
    const salida = $("#valor-cantidad");
    return salida ? parseInt(salida.textContent, 10) : 1;
}

function actualizarBotonesCantidad() {
    const p = buscarProducto(dom.modal.dataset.codigo);
    const menos = dom.modal.querySelector('[data-cantidad="-1"]');
    const mas = dom.modal.querySelector('[data-cantidad="1"]');
    if (!p || !menos) return;
    menos.disabled = cantidadModal() <= 1;
    mas.disabled = cantidadModal() >= p.stock;
}

/* =========================================================
   PANEL LATERAL EN CELULAR
   ========================================================= */
function abrirPanel(abrir) {
    dom.panelLateral.classList.toggle("abierto", abrir);
    dom.velo.classList.toggle("visible", abrir);
    document.body.style.overflow = abrir ? "hidden" : "";
}

/* =========================================================
   EVENTOS
   ========================================================= */
document.addEventListener("click", (e) => {
    const objetivo = e.target;

    const ver = objetivo.closest("[data-ver]");
    if (ver) {
        e.preventDefault();
        abrirModal(ver.dataset.ver);
        return;
    }

    if (objetivo.closest("[data-cerrar]")) {
        cerrarModal();
        return;
    }

    const botonCantidad = objetivo.closest("[data-cantidad]");
    if (botonCantidad) {
        const p = buscarProducto(dom.modal.dataset.codigo);
        const nueva = Math.min(p.stock, Math.max(1, cantidadModal() + parseInt(botonCantidad.dataset.cantidad, 10)));
        $("#valor-cantidad").textContent = nueva;
        actualizarBotonesCantidad();
        return;
    }

    const agregarModal = objetivo.closest("[data-agregar-modal]");
    if (agregarModal) {
        const resultado = agregarAlCarrito(agregarModal.dataset.agregarModal, cantidadModal());
        if (resultado.ok) cerrarModal();
        mostrarAviso(escapar(resultado.mensaje), resultado.ok ? "fa-check-circle" : "fa-exclamation-circle");
        return;
    }

    const comprar = objetivo.closest("[data-comprar]");
    if (comprar) {
        const resultado = agregarAlCarrito(comprar.dataset.comprar, cantidadModal());
        if (resultado.ok) {
            cerrarModal();
            mostrarAviso("Producto listo en tu carrito. Te llevamos al pago...", "fa-credit-card");
            setTimeout(() => { location.href = "pasarela-pagos.html"; }, 900);
        } else {
            mostrarAviso(escapar(resultado.mensaje), "fa-exclamation-circle");
        }
        return;
    }

    const quitar = objetivo.closest("[data-quitar]");
    if (quitar) {
        const tipo = quitar.dataset.quitar;
        if (tipo === "q") irA({ cat: estado.cat, sub: estado.sub, marcas: estado.marcas });
        if (tipo === "marca") irA({ cat: estado.cat, sub: estado.sub, q: estado.q, marcas: estado.marcas.filter((m) => m !== quitar.dataset.valor) });
        if (tipo === "precio") { estado.min = null; estado.max = null; }
        if (tipo === "stock") estado.soloStock = false;
        if (tipo === "oferta") estado.soloOferta = false;
        if (tipo === "todo") {
            estado.min = null; estado.max = null; estado.soloStock = false; estado.soloOferta = false;
            irA({ cat: estado.cat, sub: estado.sub });
            return;
        }
        if (["precio", "stock", "oferta"].includes(tipo)) {
            estado.pagina = 1;
            render();
        }
        return;
    }

    const botonPagina = objetivo.closest("[data-pagina]");
    if (botonPagina && !botonPagina.disabled) {
        estado.pagina = parseInt(botonPagina.dataset.pagina, 10);
        render();
        subirAResultados();
        return;
    }

    const desplegar = objetivo.closest("button.btn-desplegar");
    if (desplegar) {
        const item = desplegar.closest(".cat-item");
        desplegar.setAttribute("aria-expanded", item.classList.toggle("abierto"));
    }
});

dom.panelLateral.addEventListener("click", (e) => {
    if (e.target.closest("a.cat-enlace, a.sub-enlace")) abrirPanel(false);
});

dom.filtroMarcas.addEventListener("change", () => {
    const marcadas = Array.from(dom.filtroMarcas.querySelectorAll("input:checked")).map((c) => c.value);
    irA({ cat: estado.cat, sub: estado.sub, q: estado.q, marcas: marcadas });
});

dom.formFiltros.addEventListener("submit", (e) => {
    e.preventDefault();
    let min = dom.precioMin.value === "" ? null : Math.max(0, Number(dom.precioMin.value));
    let max = dom.precioMax.value === "" ? null : Math.max(0, Number(dom.precioMax.value));
    if (min !== null && max !== null && min > max) [min, max] = [max, min];
    estado.min = min;
    estado.max = max;
    estado.pagina = 1;
    render();
});

dom.soloStock.addEventListener("change", () => { estado.soloStock = dom.soloStock.checked; estado.pagina = 1; render(); });
dom.soloOferta.addEventListener("change", () => { estado.soloOferta = dom.soloOferta.checked; estado.pagina = 1; render(); });

dom.btnLimpiar.addEventListener("click", () => {
    estado.min = null; estado.max = null; estado.soloStock = false; estado.soloOferta = false;
    irA({ cat: estado.cat, sub: estado.sub, q: estado.q });
});

dom.selectOrden.addEventListener("change", () => { estado.orden = dom.selectOrden.value; estado.pagina = 1; render(); });

dom.btnVerTodo.addEventListener("click", () => {
    estado.min = null; estado.max = null; estado.soloStock = false; estado.soloOferta = false;
    irA({});
});

dom.btnFiltrar.addEventListener("click", () => abrirPanel(true));
dom.btnCerrarPanel.addEventListener("click", () => abrirPanel(false));
dom.velo.addEventListener("click", () => abrirPanel(false));

document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    cerrarModal();
    abrirPanel(false);
});

window.addEventListener("hashchange", () => {
    leerHash();
    render();
    subirAResultados();
});

document.addEventListener("DOMContentLoaded", () => {
    leerHash();
    render();
});
