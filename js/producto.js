/* =========================================================
   MUNDO TECH - Detalle de producto (producto.html?id=MT-001)
   Sitemap 2.1: galería con zoom, marca verificada, precios,
   variantes, compra rápida, stock, envío por distrito,
   ficha técnica, garantía, reseñas y productos relacionados.
   ========================================================= */

const ICONOS_FICHA = {
    procesador: ["fa-microchip", "Procesador"],
    memoria: ["fa-memory", "Memoria RAM"],
    almacenamiento: ["fa-hdd", "Almacenamiento"],
    pantalla: ["fa-desktop", "Pantalla"],
    conectividad: ["fa-wifi", "Puertos y conectividad"],
    bateria: ["fa-battery-three-quarters", "Batería"],
    peso: ["fa-weight-hanging", "Peso aproximado"],
    potencia: ["fa-bolt", "Potencia"],
    capacidad: ["fa-box", "Capacidad"],
    compatibilidad: ["fa-link", "Compatibilidad"],
    extra: ["fa-star", "Característica destacada"]
};

const producto = buscarProducto(parametroUrl("id") || "");
const ficha = producto ? (FICHAS[producto.codigo] || { specs: {} }) : null;
let colorElegido = ficha && ficha.colores ? ficha.colores[0] : null;
let comboElegido = false;
let accesorioCombo = null;

const el = (id) => document.getElementById(id);

/* ---------- Cantidad ---------- */
function cantidadElegida() {
    return parseInt(el("valor-cantidad").textContent, 10);
}

function disponibles() {
    return producto.stock - (leerCarrito()[producto.codigo] || 0);
}

function actualizarCantidad(nueva) {
    const maximo = Math.max(1, disponibles());
    const valor = Math.min(maximo, Math.max(1, nueva));
    el("valor-cantidad").textContent = valor;
    el("menos").disabled = valor <= 1;
    el("mas").disabled = valor >= maximo;
}

/* ---------- Bloques ---------- */
function renderPrecios() {
    const ahorro = producto.precioAnterior ? producto.precioAnterior - producto.precio : 0;
    el("detalle-precios").innerHTML = `
        ${producto.precioAnterior ? `<del class="precio-anterior">Antes ${formatoSoles(producto.precioAnterior)}</del>` : ""}
        <div class="detalle-precio-fila">
            <span class="precio">${formatoSoles(producto.precio)}</span>
            ${producto.precioAnterior ? `<span class="insignia insignia-oferta">-${descuento(producto)}%</span>` : ""}
        </div>
        ${ahorro ? `<span class="ahorro">Ahorras ${formatoSoles(ahorro)}</span>` : ""}
        <small class="incluye-igv">Precio final, incluye IGV</small>`;
}

function renderVariantes() {
    let html = "";
    if (ficha.colores) {
        html += `
        <div class="variante">
            <p>Color: <strong id="color-elegido">${escapar(colorElegido)}</strong></p>
            <div class="opciones">
                ${ficha.colores.map((c) => `<button type="button" class="opcion ${c === colorElegido ? "activa" : ""}" data-color="${escapar(c)}" aria-pressed="${c === colorElegido}">${escapar(c)}</button>`).join("")}
            </div>
        </div>`;
    }
    accesorioCombo = productosRelacionados(producto, 1)[0] || null;
    if (accesorioCombo && producto.stock > 0) {
        html += `
        <div class="variante">
            <p>Llévalo:</p>
            <div class="opciones">
                <button type="button" class="opcion ${!comboElegido ? "activa" : ""}" data-combo="0" aria-pressed="${!comboElegido}">Solo el equipo</button>
                <button type="button" class="opcion ${comboElegido ? "activa" : ""}" data-combo="1" aria-pressed="${comboElegido}">
                    En paquete + ${escapar(accesorioCombo.nombre)} (+${formatoSoles(accesorioCombo.precio)})
                </button>
            </div>
        </div>`;
    }
    el("variantes").innerHTML = html;
}

function renderStock() {
    const libres = disponibles();
    const enCarrito = leerCarrito()[producto.codigo] || 0;
    let clase = "ok";
    let texto = `<strong>En stock:</strong> ${producto.stock} unidades disponibles`;
    if (producto.stock === 0) {
        clase = "cero";
        texto = "<strong>Agotado</strong> por el momento";
    } else if (producto.stock <= 3) {
        clase = "bajo";
        texto = `<strong>¡Quedan solo ${producto.stock}!</strong> Compra pronto`;
    }
    const porcentaje = Math.min(100, Math.round((producto.stock / 20) * 100));
    el("detalle-stock").className = `detalle-stock ${clase}`;
    el("detalle-stock").innerHTML = `
        <p>${texto}${enCarrito ? ` · ya tienes ${enCarrito} en tu carrito` : ""}</p>
        <div class="barra-stock" aria-hidden="true"><span style="width:${porcentaje}%"></span></div>`;

    const sinUnidades = producto.stock === 0 || libres <= 0;
    el("btn-comprar").disabled = sinUnidades;
    el("btn-agregar").disabled = sinUnidades;
    el("bloque-cantidad").hidden = sinUnidades;
    actualizarCantidad(cantidadElegida());
}

function renderEnvio() {
    const select = el("envio-distrito");
    if (!select.options.length) {
        select.innerHTML = DISTRITOS.map((d) => `<option>${d}</option>`).join("");
    }
    select.value = distritoActual();
    el("envio-texto").innerHTML = producto.stock === 0
        ? "Te avisaremos cuando vuelva a estar disponible."
        : `<strong>${escapar(textoEnvio(select.value))}</strong> · ${producto.precio >= ENVIO_GRATIS_DESDE ? "Envío gratis" : `Envío ${formatoSoles(COSTO_ENVIO)} (gratis desde ${formatoSoles(ENVIO_GRATIS_DESDE)})`}`;
}

function renderFicha() {
    el("detalle-descripcion").textContent = producto.descripcion;
    const filas = Object.entries(ficha.specs || {}).map(([clave, valor]) => {
        const [icono, nombre] = ICONOS_FICHA[clave] || ["fa-info-circle", clave];
        return `<tr><th scope="row"><i class="fas ${icono}"></i> ${nombre}</th><td>${escapar(valor)}</td></tr>`;
    });
    filas.unshift(`<tr><th scope="row"><i class="fas fa-tag"></i> Marca y modelo</th><td>${escapar(producto.nombre)}</td></tr>`);
    el("tabla-ficha").innerHTML = `<caption class="oculto">Especificaciones de ${escapar(producto.nombre)}</caption><tbody>${filas.join("")}</tbody>`;

    const meses = ficha.garantia || 0;
    el("garantia-texto").innerHTML = meses
        ? `Este producto tiene <strong>${meses} meses de garantía oficial</strong> de ${escapar(producto.marca)}. Si el equipo presenta fallas de fábrica, escríbenos con tu número de pedido y lo gestionamos por ti con el servicio técnico autorizado.`
        : `Este producto no tiene garantía de fábrica por ser un servicio o consumible, pero si no funciona al recibirlo te lo cambiamos sin costo dentro de los primeros 7 días.`;
}

function renderResenas() {
    const lista = resenasDe(producto.codigo);
    const promedio = promedioResenas(lista);
    const conteo = [5, 4, 3, 2, 1].map((n) => lista.filter((r) => r.estrellas === n).length);

    el("detalle-rating").innerHTML = `${estrellasHTML(promedio)} <span>${promedio.toFixed(1)} · ${lista.length} reseñas</span>`;

    el("resenas-resumen").innerHTML = `
        <p class="resenas-promedio">${promedio.toFixed(1)}</p>
        ${estrellasHTML(promedio)}
        <p>${lista.length} reseñas de compradores</p>
        <ul class="resenas-barras">
            ${conteo.map((n, i) => `
                <li><span>${5 - i} <i class="fas fa-star"></i></span>
                    <div class="barra"><span style="width:${lista.length ? (n / lista.length) * 100 : 0}%"></span></div>
                    <span>${n}</span></li>`).join("")}
        </ul>`;

    el("resenas-lista").innerHTML = lista.map((r) => `
        <li class="resena">
            <div class="resena-cabecera">
                <span class="resena-avatar">${escapar(r.autor.charAt(0))}</span>
                <div>
                    <strong>${escapar(r.autor)}</strong>
                    <small>${r.propia ? "Tu reseña" : `Compra verificada · ${escapar(r.distrito)}`}</small>
                </div>
                ${estrellasHTML(r.estrellas)}
            </div>
            <p>${escapar(r.texto)}</p>
        </li>`).join("");
}

function renderRelacionados() {
    const lista = productosRelacionados(producto, 4);
    el("relacionados").innerHTML = lista.map(tarjetaHTML).join("");
}

function renderGaleria() {
    el("insignias").innerHTML = `
        ${producto.precioAnterior ? `<span class="insignia insignia-oferta">-${descuento(producto)}%</span>` : ""}
        ${producto.stock === 0 ? `<span class="insignia insignia-agotado">Agotado</span>` : ""}`;
    el("galeria-media").innerHTML = imagenProducto(producto);
    if (!producto.imagen) {
        el("btn-ampliar").hidden = true;
        document.querySelector(".galeria-ayuda").hidden = true;
        el("galeria-principal").classList.add("sin-foto");
    }
}

function renderCabecera() {
    const cat = buscarCategoria(producto.categoria);
    const sub = buscarSubcategoria(cat, producto.subcategoria);
    document.title = `${producto.nombre} | Mundo Tech`;
    el("migas").innerHTML = `
        <li><a href="index.html">Inicio</a></li>
        <li><a href="productos.html">Tienda</a></li>
        <li><a href="productos.html#cat=${cat.id}">${cat.nombre}</a></li>
        ${sub ? `<li><a href="productos.html#cat=${cat.id}&sub=${sub.id}">${sub.nombre}</a></li>` : ""}
        <li>${escapar(producto.nombre)}</li>`;
    el("detalle-marca").textContent = producto.marca;
    el("detalle-nombre").textContent = producto.nombre;
    el("detalle-codigo").textContent = `Código: ${producto.codigo} · ${cat.nombre}${sub ? " / " + sub.nombre : ""}`;
}

/* ---------- Compra ---------- */
function agregar() {
    const cantidad = cantidadElegida();
    const resultado = agregarAlCarrito(producto.codigo, cantidad);
    if (!resultado.ok) {
        mostrarAviso(escapar(resultado.mensaje), "fa-exclamation-circle");
        return false;
    }
    let mensaje = `<strong>${escapar(producto.nombre)}</strong>${colorElegido ? ` (${escapar(colorElegido)})` : ""} en tu carrito`;
    if (comboElegido && accesorioCombo) {
        const extra = agregarAlCarrito(accesorioCombo.codigo, 1);
        if (extra.ok) mensaje += ` + ${escapar(accesorioCombo.nombre)}`;
    }
    mostrarAviso(mensaje);
    renderStock();
    return true;
}

/* =========================================================
   INICIO
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    if (!producto) {
        el("detalle").hidden = true;
        el("no-encontrado").hidden = false;
        return;
    }

    renderCabecera();
    renderGaleria();
    renderPrecios();
    renderVariantes();
    renderEnvio();
    renderFicha();
    renderResenas();
    renderRelacionados();
    actualizarCantidad(1);
    renderStock();

    /* Zoom: la foto sigue al mouse */
    const marco = el("galeria-principal");
    marco.addEventListener("mousemove", (e) => {
        const img = marco.querySelector("img");
        if (!img) return;
        const caja = marco.getBoundingClientRect();
        const x = ((e.clientX - caja.left) / caja.width) * 100;
        const y = ((e.clientY - caja.top) / caja.height) * 100;
        img.style.transformOrigin = `${x}% ${y}%`;
        marco.classList.add("zoom");
    });
    marco.addEventListener("mouseleave", () => marco.classList.remove("zoom"));

    /* Pantalla completa */
    function abrirVisor() {
        if (!producto.imagen) return;
        el("visor-img").src = producto.imagen;
        el("visor-img").alt = producto.nombre;
        el("visor").hidden = false;
        el("visor-cerrar").focus();
    }
    el("btn-ampliar").addEventListener("click", abrirVisor);
    marco.addEventListener("keydown", (e) => { if (e.key === "Enter") abrirVisor(); });
    el("visor").addEventListener("click", (e) => {
        if (e.target.id !== "visor-img") el("visor").hidden = true;
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") el("visor").hidden = true;
    });

    /* Variantes */
    el("variantes").addEventListener("click", (e) => {
        const color = e.target.closest("[data-color]");
        const combo = e.target.closest("[data-combo]");
        if (color) colorElegido = color.dataset.color;
        if (combo) comboElegido = combo.dataset.combo === "1";
        if (color || combo) renderVariantes();
    });

    /* Cantidad */
    el("menos").addEventListener("click", () => actualizarCantidad(cantidadElegida() - 1));
    el("mas").addEventListener("click", () => actualizarCantidad(cantidadElegida() + 1));

    /* Envío por distrito (sincronizado con el header) */
    el("envio-distrito").addEventListener("change", (e) => {
        guardarDistrito(e.target.value);
        const select = document.getElementById("select-distrito");
        if (select) select.value = e.target.value;
        renderEnvio();
    });
    document.addEventListener("distrito-cambiado", renderEnvio);

    /* Botones de compra */
    el("btn-agregar").addEventListener("click", agregar);
    el("btn-comprar").addEventListener("click", () => {
        if (agregar()) setTimeout(() => { location.href = "pasarela-pagos.html"; }, 700);
    });

    /* Las tarjetas relacionadas llevan a su ficha */
    el("relacionados").addEventListener("click", (e) => {
        const ver = e.target.closest("[data-ver]");
        if (ver) location.href = urlProducto(ver.dataset.ver);
    });

    /* Reseñas */
    el("form-resena").addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = el("resena-nombre");
        const texto = el("resena-texto");
        const okNombre = marcarCampo(nombre, nombre.value.trim().length >= 2, "Escribe tu nombre (mínimo 2 letras).");
        const okTexto = marcarCampo(texto, texto.value.trim().length >= 10, "Cuéntanos un poco más (mínimo 10 caracteres).");
        if (!okNombre || !okTexto) return;
        guardarResena(producto.codigo, {
            autor: nombre.value.trim(),
            estrellas: parseInt(document.querySelector('input[name="estrellas"]:checked').value, 10),
            texto: texto.value.trim(),
            distrito: distritoActual(),
            propia: true
        });
        e.target.reset();
        renderResenas();
        mostrarAviso("¡Gracias! Tu reseña se publicó.");
    });
});
