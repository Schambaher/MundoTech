/* =========================================================
   MUNDO TECH - Funciones compartidas por todas las páginas
   (necesita js/productos.js cargado antes)
   ---------------------------------------------------------
   - Utilidades (formato de soles, búsqueda sin tildes, etc.)
   - Carrito guardado en el navegador (localStorage)
   - Cupones, envío por distrito, IGV y totales
   - Datos de envío, pedido y sesión de usuario
   Nota: es un proyecto académico sin servidor; en una tienda
   real los pagos, usuarios y pedidos se validan en el backend.
   ========================================================= */

const CLAVES = {
    carrito: "mundotech-carrito",
    distrito: "mundotech-distrito",
    cupon: "mundotech-cupon",
    datos: "mundotech-datos-envio",
    pedido: "mundotech-ultimo-pedido",
    usuarios: "mundotech-usuarios",
    sesion: "mundotech-sesion",
    registro: "mundotech-registro",
    resenas: "mundotech-resenas",
    metodo: "mundotech-metodo-pago"
};

const IGV = 0.18;                   /* los precios ya incluyen IGV */
const ENVIO_GRATIS_DESDE = 299;     /* soles */
const COSTO_ENVIO = 15;             /* soles, Lima Metropolitana */
const DISTRITOS_24H = ["Miraflores", "San Isidro", "Santiago de Surco", "San Borja", "Barranco", "Surquillo", "Lince"];
const DISTRITOS = DISTRITOS_24H.concat(["Jesús María", "Magdalena del Mar", "Pueblo Libre", "San Miguel", "Cercado de Lima", "La Molina", "Breña", "La Victoria", "Chorrillos"]);

/* Cupones de descuento (porcentaje sobre el subtotal) */
const CUPONES = {
    MUNDOTECH10: { porcentaje: 10, descripcion: "10 % de descuento" },
    BIENVENIDA15: { porcentaje: 15, descripcion: "15 % por ser nuevo usuario" },
    GAMER20: { porcentaje: 20, descripcion: "20 % en toda la compra (Semana Gamer)" }
};

/* ---------- Utilidades ---------- */
function normalizar(texto) {
    return String(texto).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function escapar(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formatoSoles(monto) {
    return "S/ " + monto.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function buscarCategoria(id) {
    return CATEGORIAS.find((c) => c.id === id);
}

function buscarSubcategoria(cat, id) {
    return cat ? cat.subcategorias.find((s) => s.id === id) : undefined;
}

function buscarProducto(codigo) {
    return PRODUCTOS.find((p) => p.codigo === codigo);
}

function iconoProducto(p) {
    if (p.icono) return p.icono;
    const cat = buscarCategoria(p.categoria);
    const sub = buscarSubcategoria(cat, p.subcategoria);
    return sub ? sub.icono : cat.icono;
}

function descuento(p) {
    return p.precioAnterior ? Math.round((1 - p.precio / p.precioAnterior) * 100) : 0;
}

function textoBusqueda(p) {
    const cat = buscarCategoria(p.categoria);
    const sub = buscarSubcategoria(cat, p.subcategoria);
    return normalizar([p.nombre, p.marca, p.codigo, cat.nombre, sub ? sub.nombre : ""].join(" "));
}

function coincideBusqueda(p, consulta) {
    const palabras = normalizar(consulta).split(/\s+/).filter(Boolean);
    const texto = textoBusqueda(p);
    return palabras.every((palabra) => texto.includes(palabra));
}

/* Foto del producto o, si no tiene, su ícono (Font Awesome) */
function imagenProducto(p) {
    if (p.imagen) {
        return `<img src="${escapar(p.imagen)}" alt="${escapar(p.nombre)}" loading="lazy">`;
    }
    return `<i class="fas ${iconoProducto(p)}" aria-hidden="true"></i>`;
}

function urlProducto(codigo) {
    return "producto.html?id=" + encodeURIComponent(codigo);
}

function parametroUrl(nombre) {
    return new URLSearchParams(location.search).get(nombre);
}

/* localStorage puede fallar (modo privado): siempre con try/catch */
function leerStorage(clave, porDefecto) {
    try {
        const valor = localStorage.getItem(clave);
        return valor ? JSON.parse(valor) : porDefecto;
    } catch (e) {
        return porDefecto;
    }
}

function guardarStorage(clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
    } catch (e) {
        /* sin almacenamiento: la página sigue funcionando */
    }
}

function borrarStorage(clave) {
    try {
        localStorage.removeItem(clave);
    } catch (e) {
        /* nada */
    }
}

/* =========================================================
   CARRITO   { "MT-001": 2, "MT-024": 1 }
   ========================================================= */
function leerCarrito() {
    const carrito = leerStorage(CLAVES.carrito, {});
    /* limpia códigos que ya no existen */
    Object.keys(carrito).forEach((codigo) => {
        if (!buscarProducto(codigo) || carrito[codigo] < 1) delete carrito[codigo];
    });
    return carrito;
}

function guardarCarrito(carrito) {
    guardarStorage(CLAVES.carrito, carrito);
    document.dispatchEvent(new CustomEvent("carrito-actualizado"));
}

function cantidadEnCarrito() {
    return Object.values(leerCarrito()).reduce((suma, n) => suma + n, 0);
}

/* Devuelve { ok, mensaje } */
function agregarAlCarrito(codigo, cantidad) {
    const p = buscarProducto(codigo);
    if (!p) return { ok: false, mensaje: "Producto no encontrado." };
    if (p.stock === 0) return { ok: false, mensaje: "Este producto está agotado." };

    const carrito = leerCarrito();
    const actual = carrito[codigo] || 0;
    if (actual + cantidad > p.stock) {
        return {
            ok: false,
            mensaje: `Solo hay ${p.stock} ${p.stock === 1 ? "unidad" : "unidades"} y ya tienes ${actual} en tu carrito.`
        };
    }
    carrito[codigo] = actual + cantidad;
    guardarCarrito(carrito);
    return { ok: true, mensaje: `${p.nombre} se agregó al carrito.` };
}

function cambiarCantidad(codigo, nuevaCantidad) {
    const p = buscarProducto(codigo);
    const carrito = leerCarrito();
    if (!p) return;
    if (nuevaCantidad <= 0) {
        delete carrito[codigo];
    } else {
        carrito[codigo] = Math.min(nuevaCantidad, p.stock);
    }
    guardarCarrito(carrito);
}

function quitarDelCarrito(codigo) {
    cambiarCantidad(codigo, 0);
}

function vaciarCarrito() {
    guardarCarrito({});
    borrarStorage(CLAVES.cupon);
}

/* Lista de { producto, cantidad, importe } */
function itemsCarrito() {
    const carrito = leerCarrito();
    return Object.keys(carrito).map((codigo) => {
        const producto = buscarProducto(codigo);
        return { producto, cantidad: carrito[codigo], importe: producto.precio * carrito[codigo] };
    });
}

/* ---------- Cupón ---------- */
function cuponActual() {
    const codigo = leerStorage(CLAVES.cupon, null);
    return codigo && CUPONES[codigo] ? { codigo, ...CUPONES[codigo] } : null;
}

/* Devuelve { ok, mensaje } */
function aplicarCupon(texto) {
    const codigo = String(texto || "").trim().toUpperCase();
    if (!codigo) return { ok: false, mensaje: "Escribe un código de descuento." };
    if (!CUPONES[codigo]) return { ok: false, mensaje: `El código "${codigo}" no es válido.` };
    guardarStorage(CLAVES.cupon, codigo);
    return { ok: true, mensaje: `Código ${codigo} aplicado: ${CUPONES[codigo].descripcion}.` };
}

function quitarCupon() {
    borrarStorage(CLAVES.cupon);
}

/* ---------- Distrito y envío ---------- */
function distritoActual() {
    const guardado = leerStorage(CLAVES.distrito, null);
    return DISTRITOS.includes(guardado) ? guardado : "Miraflores";
}

function guardarDistrito(distrito) {
    guardarStorage(CLAVES.distrito, distrito);
}

function horasEnvio(distrito) {
    return DISTRITOS_24H.includes(distrito) ? 24 : 48;
}

function textoEnvio(distrito) {
    return horasEnvio(distrito) === 24
        ? `Llega mañana a ${distrito} (24 h)`
        : `Llega en 48 h a ${distrito}`;
}

/* ---------- Totales: subtotal, descuento, envío, IGV y total ---------- */
function calcularTotales() {
    const items = itemsCarrito();
    const unidades = items.reduce((s, i) => s + i.cantidad, 0);
    const subtotal = items.reduce((s, i) => s + i.importe, 0);
    const cupon = cuponActual();
    const montoDescuento = cupon ? Math.round(subtotal * cupon.porcentaje) / 100 : 0;
    const conDescuento = subtotal - montoDescuento;
    const envio = items.length === 0 || conDescuento >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
    const total = conDescuento + envio;
    const igv = total - total / (1 + IGV);   /* IGV incluido en el total */

    return { items, unidades, subtotal, cupon, descuento: montoDescuento, envio, igv, total };
}

/* ---------- Datos de envío (4.1) ---------- */
function leerDatosEnvio() {
    return leerStorage(CLAVES.datos, null);
}

function guardarDatosEnvio(datos) {
    guardarStorage(CLAVES.datos, datos);
}

/* ---------- Pedido confirmado (4.3) ---------- */
function crearPedido(pago) {
    const totales = calcularTotales();
    const datos = leerDatosEnvio();
    const pedido = {
        numero: "MT-" + Date.now().toString().slice(-8),
        fecha: new Date().toISOString(),
        items: totales.items.map((i) => ({ codigo: i.producto.codigo, nombre: i.producto.nombre, cantidad: i.cantidad, importe: i.importe })),
        subtotal: totales.subtotal,
        descuento: totales.descuento,
        cupon: totales.cupon ? totales.cupon.codigo : null,
        envio: totales.envio,
        igv: totales.igv,
        total: totales.total,
        datos,
        pago
    };
    guardarStorage(CLAVES.pedido, pedido);
    vaciarCarrito();
    return pedido;
}

function ultimoPedido() {
    return leerStorage(CLAVES.pedido, null);
}

/* =========================================================
   USUARIOS (5. Inicio de sesión / Registro)
   Demo sin servidor: la contraseña se guarda con un hash simple.
   ========================================================= */
function hashSimple(texto) {
    let h = 5381;
    for (let i = 0; i < texto.length; i++) {
        h = ((h << 5) + h + texto.charCodeAt(i)) >>> 0;
    }
    return h.toString(16);
}

function leerUsuarios() {
    return leerStorage(CLAVES.usuarios, {});
}

function guardarUsuario(correo, contrasena) {
    const usuarios = leerUsuarios();
    usuarios[correo.toLowerCase()] = { correo: correo.toLowerCase(), clave: hashSimple(contrasena), creado: new Date().toISOString() };
    guardarStorage(CLAVES.usuarios, usuarios);
}

function validarUsuario(correo, contrasena) {
    const usuario = leerUsuarios()[String(correo).toLowerCase()];
    return Boolean(usuario && usuario.clave === hashSimple(contrasena));
}

function iniciarSesion(correo, recordar) {
    guardarStorage(CLAVES.sesion, { correo: correo.toLowerCase(), recordar: Boolean(recordar) });
}

function sesionActual() {
    return leerStorage(CLAVES.sesion, null);
}

function cerrarSesion() {
    borrarStorage(CLAVES.sesion);
}

function nombreDeCorreo(correo) {
    const nombre = String(correo).split("@")[0].replace(/[._-]+/g, " ");
    return nombre.charAt(0).toUpperCase() + nombre.slice(1);
}

/* =========================================================
   VALIDACIONES DE FORMULARIOS
   ========================================================= */
const VALIDAR = {
    correo: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    celular: (v) => /^9\d{8}$/.test(v.replace(/\s/g, "")),
    dni: (v) => /^\d{8}$/.test(v.trim()),
    ce: (v) => /^[a-zA-Z0-9]{9,12}$/.test(v.trim()),
    pasaporte: (v) => /^[a-zA-Z0-9]{6,12}$/.test(v.trim()),
    ruc: (v) => /^(10|20)\d{9}$/.test(v.trim()),
    contrasena: (v) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v),
    /* Algoritmo de Luhn para números de tarjeta */
    tarjeta: (v) => {
        const numero = v.replace(/\s/g, "");
        if (!/^\d{13,19}$/.test(numero)) return false;
        let suma = 0;
        let doble = false;
        for (let i = numero.length - 1; i >= 0; i--) {
            let d = parseInt(numero[i], 10);
            if (doble) {
                d *= 2;
                if (d > 9) d -= 9;
            }
            suma += d;
            doble = !doble;
        }
        return suma % 10 === 0;
    },
    vencimiento: (v) => {
        const m = v.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
        if (!m) return false;
        const fin = new Date(2000 + parseInt(m[2], 10), parseInt(m[1], 10), 1);
        return fin > new Date();
    },
    cvv: (v) => /^\d{3,4}$/.test(v.trim())
};

/* Muestra/oculta el mensaje de error debajo de un campo */
function marcarCampo(input, valido, mensaje) {
    const id = input.id + "-error";
    let error = document.getElementById(id);
    if (!error) {
        error = document.createElement("small");
        error.id = id;
        error.className = "campo-error";
        error.setAttribute("role", "alert");
        input.insertAdjacentElement("afterend", error);
    }
    error.textContent = valido ? "" : mensaje;
    input.setAttribute("aria-invalid", valido ? "false" : "true");
    if (!valido) input.setAttribute("aria-describedby", id);
    return valido;
}

/* =========================================================
   RESEÑAS (Prueba social)
   Reseñas de ejemplo para la maqueta + las que escribe el usuario.
   ========================================================= */
const RESENAS_BASE = [
    { autor: "Carla M.", distrito: "Surco", estrellas: 5, texto: "Llegó al día siguiente y bien embalado. Producto original, tal cual la descripción." },
    { autor: "Jorge R.", distrito: "San Borja", estrellas: 4, texto: "Muy buen producto por el precio. La asesoría por WhatsApp me ayudó a decidirme." },
    { autor: "Lucía P.", distrito: "Miraflores", estrellas: 5, texto: "Excelente calidad. Lo uso todos los días para estudiar y trabajar." },
    { autor: "Diego S.", distrito: "Lince", estrellas: 4, texto: "Cumple con lo prometido. El envío tardó un poco más por mi distrito, pero avisaron." },
    { autor: "Andrea V.", distrito: "Jesús María", estrellas: 5, texto: "Compré con boleta y todo fue rápido. Volvería a comprar en Mundo Tech." },
    { autor: "Kevin T.", distrito: "San Miguel", estrellas: 3, texto: "Buen producto, aunque esperaba que viniera con más accesorios en la caja." },
    { autor: "María F.", distrito: "Barranco", estrellas: 5, texto: "Garantía oficial y factura al toque. Recomendado." }
];

function resenasDe(codigo) {
    /* 3 reseñas de ejemplo elegidas según el código (siempre las mismas) */
    const n = parseInt(codigo.replace(/\D/g, ""), 10) || 1;
    const base = [0, 1, 2].map((i) => RESENAS_BASE[(n + i * 2) % RESENAS_BASE.length]);
    const propias = (leerStorage(CLAVES.resenas, {})[codigo] || []);
    return propias.concat(base);
}

function guardarResena(codigo, resena) {
    const todas = leerStorage(CLAVES.resenas, {});
    todas[codigo] = [resena].concat(todas[codigo] || []);
    guardarStorage(CLAVES.resenas, todas);
}

function promedioResenas(lista) {
    if (lista.length === 0) return 0;
    return lista.reduce((s, r) => s + r.estrellas, 0) / lista.length;
}

function estrellasHTML(valor) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        if (valor >= i) html += '<i class="fas fa-star"></i>';
        else if (valor >= i - 0.5) html += '<i class="fas fa-star-half-alt"></i>';
        else html += '<i class="far fa-star"></i>';
    }
    return `<span class="estrellas" aria-label="${valor.toFixed(1)} de 5 estrellas">${html}</span>`;
}

/* =========================================================
   PRODUCTOS RELACIONADOS (Cross-selling)
   ========================================================= */
const COMPLEMENTOS = {
    "audifonos": ["baterias", "cables", "parlantes"],
    "microfonos": ["podcast", "audifonos"],
    "podcast": ["microfonos", "audifonos"],
    "parlantes": ["baterias", "cables"],
    "celulares": ["baterias", "cables", "chips-esim", "audifonos"],
    "chips-esim": ["celulares", "baterias"],
    "baterias": ["cables", "celulares"],
    "cables": ["baterias", "celulares"],
    "tablets-smartwatches": ["cables", "baterias", "audifonos"],
    "consolas": ["accesorios-gamer", "televisores"],
    "laptops-gamer": ["accesorios-gamer", "accesorios-computo"],
    "accesorios-gamer": ["consolas", "laptops-gamer"],
    "laptops": ["accesorios-computo", "cables"],
    "pc-escritorio": ["accesorios-computo"],
    "accesorios-computo": ["laptops", "pc-escritorio"],
    "": ["smart-home"],
    "televisores": ["consolas", "smart-home"],
    "cocina": ["limpieza", "smart-home"],
    "limpieza": ["cocina", "smart-home"]
};

function productosRelacionados(p, cantidad) {
    const subs = COMPLEMENTOS[p.subcategoria] || [];
    const candidatos = PRODUCTOS.filter((otro) =>
        otro.codigo !== p.codigo && otro.stock > 0 &&
        (subs.includes(otro.subcategoria) || subs.includes(otro.categoria) ||
         (otro.categoria === p.categoria && otro.subcategoria === p.subcategoria))
    );
    /* primero según el orden de COMPLEMENTOS y luego los más baratos que el producto */
    const rango = (otro) => {
        const i = Math.max(subs.indexOf(otro.subcategoria), subs.indexOf(otro.categoria));
        return i === -1 ? 99 : i;
    };
    candidatos.sort((a, b) => rango(a) - rango(b) || (a.precio < p.precio ? 0 : 1) - (b.precio < p.precio ? 0 : 1) || a.precio - b.precio);
    return candidatos.slice(0, cantidad);
}
