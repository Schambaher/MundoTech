/* =========================================================
   MUNDO TECH - Header global y footer (páginas con css/productos.css)
   (necesita js/productos.js y js/tienda.js cargados antes)
   ---------------------------------------------------------
   En el HTML solo se dejan los contenedores:
     <header class="cabecera" id="cabecera"></header>
     <footer class="pie" id="pie"></footer>
     <div class="aviso" id="aviso" role="status" aria-live="polite"></div>
   y este archivo dibuja el contenido (así no se repite en cada página).
   ========================================================= */

function cabeceraHTML() {
    const sesion = sesionActual();
    const cuenta = sesion
        ? `<a href="login.html" class="accion" title="Mi cuenta">
               <i class="fas fa-user-check"></i>
               <span class="accion-texto">Hola,<br>${escapar(nombreDeCorreo(sesion.correo))}</span>
           </a>`
        : `<a href="login.html" class="accion" title="Iniciar sesión">
               <i class="far fa-user"></i>
               <span class="accion-texto">Iniciar<br>sesión</span>
           </a>`;

    const marcas = ["Apple", "Samsung", "Sony", "Xiaomi", "JBL", "Lenovo", "Logitech"]
        .map((m) => `<li><a href="productos.html#marca=${m}">${m}</a></li>`).join("");

    const distritos = DISTRITOS.map((d) => `<option>${d}</option>`).join("");

    return `
        <div class="cabecera-principal contenedor">
            <a href="index.html" class="logo" title="Mundo Tech - Inicio">
                <img src="imagenes/logo-mundotech.png" alt="Mundo Tech">
            </a>

            <div class="menu-categorias">
                <button type="button" class="btn-categorias" id="btn-categorias" aria-expanded="false" aria-controls="mega-menu">
                    <i class="fas fa-bars"></i> <span>Categorías</span>
                </button>
                <nav class="mega-menu" id="mega-menu" aria-label="Categorías de productos">
                    <ul class="mega-lista" id="mega-lista"></ul>
                    <div class="mega-panel" id="mega-panel"></div>
                </nav>
            </div>

            <form class="buscador" id="form-busqueda" role="search" autocomplete="off" action="productos.html">
                <label for="input-busqueda" class="oculto">Buscar productos</label>
                <i class="fas fa-search"></i>
                <input type="search" id="input-busqueda" name="q" placeholder="Búsqueda en catálogo: marca, modelo o código">
                <button type="submit" class="btn-buscar">Buscar</button>
                <ul class="sugerencias" id="sugerencias" role="listbox"></ul>
            </form>

            <div class="acciones">
                ${cuenta}
                <a href="carrito.html" class="accion carrito" title="Carrito de compras">
                    <i class="fas fa-shopping-cart"></i>
                    <span class="contador" id="contador-carrito">0</span>
                    <span class="accion-texto">Carrito</span>
                </a>
            </div>
        </div>

        <div class="barra-secundaria">
            <div class="contenedor barra-secundaria-interna">
                <label class="direccion" for="select-distrito">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Enviar a:</span>
                    <select id="select-distrito">${distritos}</select>
                </label>
                <ul class="marcas">${marcas}</ul>
            </div>
        </div>`;
}

function pieHTML() {
    return `
        <div class="contenedor pie-interno">
            <div class="pie-marca">
                <p class="pie-logo">Mund<span class="punto"></span><span class="tech">Tech</span></p>
                <p>La última tecnología en productos originales de marcas reconocidas, con asesoría personalizada y facilidades de pago.</p>
            </div>
            <div>
                <h3>Información</h3>
                <ul>
                    <li><a href="reembolso.html">Política de reembolso</a></li>
                    <li><a href="envio.html">Envío</a></li>
                    <li><a href="privacidad.html">Política de privacidad</a></li>
                </ul>
            </div>
            <div>
                <h3>Ayuda</h3>
                <ul>
                    <li><a href="terminos.html">Términos del servicio</a></li>
                    <li><a href="contacto.html">Contacto</a></li>
                    <li><a href="cookies.html">Cookies</a></li>
                </ul>
            </div>
            <div>
                <h3>Medios de pago</h3>
                <p class="pagos">
                    <i class="fab fa-cc-visa" title="Visa"></i>
                    <i class="fab fa-cc-mastercard" title="Mastercard"></i>
                    <i class="fab fa-cc-amex" title="American Express"></i>
                    <i class="fab fa-cc-paypal" title="PayPal"></i>
                </p>
            </div>
        </div>
        <p class="pie-legal">&copy; 2026 Mundo Tech. Todos los derechos reservados.</p>`;
}

/* =========================================================
   TARJETA DE PRODUCTO (se usa en el catálogo y en "relacionados")
   ========================================================= */
function textoStock(p) {
    if (p.stock === 0) return `<p class="stock cero">Agotado</p>`;
    if (p.stock === 1) return `<p class="stock bajo">¡Última unidad!</p>`;
    if (p.stock <= 3) return `<p class="stock bajo">¡Últimas ${p.stock} unidades!</p>`;
    if (p.stock > 20) return `<p class="stock">Stock: más de 20</p>`;
    return `<p class="stock">Stock: ${p.stock}</p>`;
}

function preciosHTML(p) {
    return `
        <div class="precios">
            <span class="precio">${formatoSoles(p.precio)}</span>
            ${p.precioAnterior ? `<del class="precio-anterior">${formatoSoles(p.precioAnterior)}</del>` : ""}
        </div>`;
}

function tarjetaHTML(p, indice) {
    const agotado = p.stock === 0;
    const nombre = escapar(p.nombre);
    return `
    <article class="tarjeta ${agotado ? "agotado" : ""}" style="animation-delay:${(indice || 0) * 30}ms">
        <button type="button" class="tarjeta-imagen ${p.imagen ? "con-foto" : ""}" data-ver="${p.codigo}" aria-label="Vista rápida de ${nombre}">
            <span class="insignias">
                ${p.precioAnterior ? `<span class="insignia insignia-oferta">-${descuento(p)}%</span>` : ""}
                ${agotado ? `<span class="insignia insignia-agotado">Agotado</span>` : ""}
            </span>
            ${imagenProducto(p)}
            <span class="ver-rapido"><i class="far fa-eye"></i> Vista rápida</span>
        </button>
        <div class="tarjeta-cuerpo">
            <p class="tarjeta-marca">${escapar(p.marca)} <span>${p.codigo}</span></p>
            <h3 class="tarjeta-nombre"><a href="${urlProducto(p.codigo)}">${nombre}</a></h3>
            ${textoStock(p)}
            ${preciosHTML(p)}
            <button type="button" class="btn btn-naranja" data-agregar="${p.codigo}" ${agotado ? "disabled" : ""}>
                ${agotado ? "Sin stock" : `<i class="fas fa-cart-plus"></i> <span>Agregar<span class="texto-largo"> al carrito</span></span>`}
            </button>
        </div>
    </article>`;
}

/* =========================================================
   AVISO (toast)
   ========================================================= */
let temporizadorAviso;

function mostrarAviso(mensaje, icono) {
    const aviso = document.getElementById("aviso");
    if (!aviso) return;
    aviso.innerHTML = `<i class="fas ${icono || "fa-check-circle"}"></i> <span>${mensaje}</span>`;
    aviso.classList.add("visible");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 3200);
}

/* =========================================================
   INICIO DEL HEADER: mega menú, buscador, carrito y distrito
   ========================================================= */
function iniciarCabecera() {
    const cabecera = document.getElementById("cabecera");
    const pie = document.getElementById("pie");
    if (pie) pie.innerHTML = pieHTML();
    if (!cabecera) return;
    cabecera.innerHTML = cabeceraHTML();

    const btnCategorias = document.getElementById("btn-categorias");
    const megaMenu = document.getElementById("mega-menu");
    const megaLista = document.getElementById("mega-lista");
    const megaPanel = document.getElementById("mega-panel");
    const input = document.getElementById("input-busqueda");
    const sugerencias = document.getElementById("sugerencias");
    const form = document.getElementById("form-busqueda");
    const selectDistrito = document.getElementById("select-distrito");
    const contador = document.getElementById("contador-carrito");

    /* ---------- Contador del carrito ---------- */
    function actualizarContador(animar) {
        contador.textContent = cantidadEnCarrito();
        if (animar) {
            contador.classList.remove("salto");
            void contador.offsetWidth;
            contador.classList.add("salto");
        }
    }
    actualizarContador(false);
    document.addEventListener("carrito-actualizado", () => actualizarContador(true));

    /* ---------- Distrito ---------- */
    selectDistrito.value = distritoActual();
    selectDistrito.addEventListener("change", () => {
        guardarDistrito(selectDistrito.value);
        document.dispatchEvent(new CustomEvent("distrito-cambiado"));
        mostrarAviso(`Mostrando tiempos de entrega para ${escapar(selectDistrito.value)}`, "fa-map-marker-alt");
    });

    /* ---------- Mega menú ---------- */
    megaLista.innerHTML = CATEGORIAS.map((cat) => `
        <li>
            <button type="button" data-mega="${cat.id}">
                <i class="fas ${cat.icono}"></i> ${cat.nombre} <i class="fas fa-chevron-right"></i>
            </button>
        </li>`).join("");

    function mostrarPanel(idCat) {
        const cat = buscarCategoria(idCat);
        megaLista.querySelectorAll("button").forEach((b) => b.classList.toggle("activo", b.dataset.mega === idCat));
        let enlaces;
        if (cat.subcategorias.length) {
            enlaces = cat.subcategorias.map((s) => {
                const n = PRODUCTOS.filter((p) => p.subcategoria === s.id && p.categoria === cat.id).length;
                return `<li><a href="productos.html#cat=${cat.id}&sub=${s.id}"><i class="fas ${s.icono}"></i> ${s.nombre} <small>${n}</small></a></li>`;
            }).join("");
        } else {
            enlaces = PRODUCTOS.filter((p) => p.categoria === cat.id).map((p) =>
                `<li><a href="${urlProducto(p.codigo)}"><i class="fas ${iconoProducto(p)}"></i> ${escapar(p.nombre)}</a></li>`
            ).join("");
        }
        megaPanel.innerHTML = `
            <h3>${cat.nombre} <a href="productos.html#cat=${cat.id}">Ver todo <i class="fas fa-arrow-right"></i></a></h3>
            <ul class="mega-subs">${enlaces}</ul>`;
    }
    mostrarPanel(CATEGORIAS[0].id);

    function abrirMenu(abrir) {
        megaMenu.classList.toggle("abierto", abrir);
        btnCategorias.setAttribute("aria-expanded", abrir);
    }

    btnCategorias.addEventListener("click", () => abrirMenu(!megaMenu.classList.contains("abierto")));
    ["mouseover", "click", "focusin"].forEach((evento) => {
        megaLista.addEventListener(evento, (e) => {
            const boton = e.target.closest("[data-mega]");
            if (boton) mostrarPanel(boton.dataset.mega);
        });
    });
    megaPanel.addEventListener("click", (e) => {
        if (e.target.closest("a")) abrirMenu(false);
    });

    /* ---------- Buscador con sugerencias ---------- */
    let indice = -1;
    let temporizador;

    function resaltar(texto, consulta) {
        const palabra = normalizar(consulta).split(/\s+/).filter(Boolean)[0];
        const pos = palabra ? normalizar(texto).indexOf(palabra) : -1;
        if (pos < 0) return escapar(texto);
        return escapar(texto.slice(0, pos)) + "<mark>" + escapar(texto.slice(pos, pos + palabra.length)) + "</mark>" + escapar(texto.slice(pos + palabra.length));
    }

    function cerrarSugerencias() {
        sugerencias.classList.remove("visible");
        indice = -1;
    }

    function mostrarSugerencias() {
        const consulta = input.value.trim();
        indice = -1;
        if (consulta.length < 2) {
            cerrarSugerencias();
            return;
        }
        const encontrados = PRODUCTOS.filter((p) => coincideBusqueda(p, consulta));
        if (encontrados.length === 0) {
            sugerencias.innerHTML = `<li><button type="button" disabled>Sin coincidencias para "${escapar(consulta)}"</button></li>`;
        } else {
            sugerencias.innerHTML = encontrados.slice(0, 6).map((p) => `
                <li>
                    <a href="${urlProducto(p.codigo)}" class="sugerencia" role="option">
                        <span class="sug-icono">${p.imagen ? `<img src="${escapar(p.imagen)}" alt="">` : `<i class="fas ${iconoProducto(p)}"></i>`}</span>
                        <span class="sug-texto">
                            <strong>${resaltar(p.nombre, consulta)}</strong>
                            <small>${escapar(p.marca)} · ${buscarCategoria(p.categoria).nombre}</small>
                        </span>
                        <span class="sug-precio">${formatoSoles(p.precio)}</span>
                    </a>
                </li>`).join("") + `
                <li><button type="submit" class="sug-todos">Ver los ${encontrados.length} resultados <i class="fas fa-arrow-right"></i></button></li>`;
        }
        sugerencias.classList.add("visible");
    }

    function moverSugerencia(direccion) {
        const opciones = Array.from(sugerencias.querySelectorAll("a, button:not([disabled])"));
        if (opciones.length === 0) return;
        indice = (indice + direccion + opciones.length) % opciones.length;
        opciones.forEach((o, i) => o.classList.toggle("activo", i === indice));
    }

    input.addEventListener("input", () => {
        clearTimeout(temporizador);
        temporizador = setTimeout(mostrarSugerencias, 120);
    });
    input.addEventListener("focus", () => {
        if (input.value.trim().length >= 2) mostrarSugerencias();
    });
    input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); moverSugerencia(1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); moverSugerencia(-1); }
        else if (e.key === "Escape") { cerrarSugerencias(); }
        else if (e.key === "Enter" && indice >= 0) {
            e.preventDefault();
            sugerencias.querySelectorAll("a, button:not([disabled])")[indice].click();
        }
    });

    /* En la página de productos se busca sin recargar (ver catalogo.js) */
    form.addEventListener("submit", (e) => {
        cerrarSugerencias();
        if (typeof buscarEnCatalogo === "function") {
            e.preventDefault();
            input.blur();
            buscarEnCatalogo(input.value);
        }
    });

    /* ---------- Clicks generales ---------- */
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".menu-categorias")) abrirMenu(false);
        if (!e.target.closest(".buscador")) cerrarSugerencias();

        const agregar = e.target.closest("[data-agregar]");
        if (agregar && !agregar.disabled) {
            const resultado = agregarAlCarrito(agregar.dataset.agregar, 1);
            mostrarAviso(escapar(resultado.mensaje), resultado.ok ? "fa-check-circle" : "fa-exclamation-circle");
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") abrirMenu(false);
    });
}

document.addEventListener("DOMContentLoaded", iniciarCabecera);
