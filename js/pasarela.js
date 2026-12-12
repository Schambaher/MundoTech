/* =========================================================
   MUNDO TECH - Pasarela de pago (diseño de Sebastian Schambaher)
   1. pasarela-pagos.html         Resumen del pedido
   2. pasarela-datos.html         4.1 Datos y envío
   3. pasarela-pago.html          4.2 Pago
   4. pasarela-confirmacion.html  4.3 Pedido confirmado
   Demo académica: no se cobra ni se guarda la tarjeta completa.
   ========================================================= */

const paso = document.body.dataset.pagina;
const id = (x) => document.getElementById(x);

/* ---------- Bloques comunes ---------- */
function productoHTML(item) {
    const p = item.producto;
    return `
                <div class="summary-product">
                    <div class="summary-product-image">
                        ${p.imagen ? `<img src="${escapar(p.imagen)}" alt="${escapar(p.nombre)}">` : `<div class="summary-product-noimage">${escapar(p.marca)}</div>`}
                    </div>
                    <div class="summary-product-info">
                        <h3>${escapar(p.nombre)}</h3>
                        <p>${escapar(p.descripcion)}</p>
                        <p>Código ${p.codigo}</p>
                        <p>Marca ${escapar(p.marca)} - cantidad ${item.cantidad}</p>
                        <p>${formatoSoles(item.importe)}</p>
                    </div>
                </div>`;
}

function carritoVacioHTML() {
    return `
                <div class="payment-empty">
                    <p>Tu carrito está vacío.</p>
                    <a href="productos.html">Ir a la tienda</a>
                </div>`;
}

/* Llena los totales de la caja "summary-buys" (los ids que existan) */
function pintarTotales() {
    const t = calcularTotales();
    const datos = leerDatosEnvio();
    const poner = (x, texto) => { if (id(x)) id(x).textContent = texto; };
    poner("total-productos", formatoSoles(t.subtotal));
    poner("total-envio", t.items.length === 0 ? "-" : (t.envio === 0 ? "Gratis" : formatoSoles(t.envio)));
    poner("total-igv", `IGV (18 %) incluido: ${formatoSoles(t.igv)}`);
    poner("total-final", formatoSoles(t.total));
    if (id("fila-descuento")) {
        id("fila-descuento").hidden = !t.cupon;
        poner("total-descuento", t.cupon ? `- ${formatoSoles(t.descuento)}` : "");
        poner("nombre-cupon", t.cupon ? `(${t.cupon.codigo})` : "");
    }
    if (id("total-entrega")) {
        const distrito = datos ? datos.distrito : distritoActual();
        id("total-entrega").textContent = textoEnvio(distrito);
    }
    return t;
}

/* ---------- 1. Resumen ---------- */
function iniciarResumen() {
    if (parametroUrl("metodo") === "paypal") guardarStorage(CLAVES.metodo, "paypal");

    const t = pintarTotales();
    id("lista-productos").innerHTML = t.items.length ? t.items.map(productoHTML).join("") : carritoVacioHTML();

    const datos = leerDatosEnvio();
    if (datos) {
        id("entrega-nombre").textContent = `${datos.nombres} ${datos.apellidos}`;
        id("entrega-direccion").textContent = `${datos.direccion}, ${datos.distrito} - Lima`;
        id("entrega-correo").textContent = datos.correo;
        id("entrega-tiempo").textContent = `Entrega estimada: ${textoEnvio(datos.distrito)}`;
    }

    id("btn-continuar").disabled = t.items.length === 0;
    id("btn-continuar").addEventListener("click", () => {
        location.href = "pasarela-datos.html";
    });
}

/* ---------- 2. Datos y envío (4.1) ---------- */
function iniciarDatos() {
    const t = pintarTotales();
    if (t.items.length === 0) {
        id("form-datos").innerHTML = carritoVacioHTML();
        id("btn-continuar").disabled = true;
        return;
    }

    id("distrito").innerHTML = DISTRITOS.map((d) => `<option>${d}</option>`).join("");
    id("distrito").value = distritoActual();

    /* Precargar datos guardados o los de la sesión */
    const datos = leerDatosEnvio();
    const sesion = sesionActual();
    if (datos) {
        Object.keys(datos).forEach((campo) => {
            const input = id(campo);
            if (!input) return;
            if (input.type === "checkbox") input.checked = datos[campo];
            else input.value = datos[campo];
        });
    } else if (sesion) {
        id("correo").value = sesion.correo;
    }

    id("distrito").addEventListener("change", () => {
        guardarDistrito(id("distrito").value);
        pintarTotales();
    });

    id("form-datos").addEventListener("submit", (e) => {
        e.preventDefault();
        const tipo = id("tipo-documento").value;
        const reglaDoc = { DNI: VALIDAR.dni, CE: VALIDAR.ce, Pasaporte: VALIDAR.pasaporte }[tipo];
        const textoDoc = { DNI: "El DNI tiene 8 dígitos.", CE: "El carné de extranjería tiene de 9 a 12 caracteres.", Pasaporte: "Revisa el número de pasaporte." }[tipo];

        const validos = [
            marcarCampo(id("correo"), VALIDAR.correo(id("correo").value), "Escribe un correo válido."),
            marcarCampo(id("nombres"), id("nombres").value.trim().length >= 2, "Escribe tus nombres."),
            marcarCampo(id("apellidos"), id("apellidos").value.trim().length >= 2, "Escribe tus apellidos."),
            marcarCampo(id("numero-documento"), reglaDoc(id("numero-documento").value), textoDoc),
            marcarCampo(id("celular"), VALIDAR.celular(id("celular").value), "El celular tiene 9 dígitos y empieza con 9."),
            marcarCampo(id("direccion"), id("direccion").value.trim().length >= 5, "Escribe tu dirección (calle, número, dpto.).")
        ];
        if (validos.includes(false)) {
            const primero = document.querySelector('[aria-invalid="true"]');
            if (primero) primero.focus();
            return;
        }

        guardarDatosEnvio({
            correo: id("correo").value.trim(),
            novedades: id("novedades").checked,
            nombres: id("nombres").value.trim(),
            apellidos: id("apellidos").value.trim(),
            "tipo-documento": tipo,
            "numero-documento": id("numero-documento").value.trim(),
            celular: id("celular").value.replace(/\s/g, ""),
            distrito: id("distrito").value,
            direccion: id("direccion").value.trim(),
            referencia: id("referencia").value.trim()
        });
        location.href = "pasarela-pago.html";
    });

    id("btn-continuar").addEventListener("click", () => id("form-datos").requestSubmit());
}

/* ---------- 3. Pago (4.2) ---------- */
function iniciarPago() {
    const t = pintarTotales();
    if (t.items.length === 0) {
        id("form-pago").innerHTML = carritoVacioHTML();
        id("btn-finalizar").disabled = true;
        return;
    }
    if (!leerDatosEnvio()) {
        location.href = "pasarela-datos.html";
        return;
    }

    const metodoGuardado = leerStorage(CLAVES.metodo, "tarjeta");
    const radio = document.querySelector(`input[name="metodo"][value="${metodoGuardado}"]`);
    if (radio) radio.checked = true;

    function mostrarMetodo() {
        const metodo = document.querySelector('input[name="metodo"]:checked').value;
        id("datos-tarjeta").hidden = metodo !== "tarjeta";
        id("datos-paypal").hidden = metodo !== "paypal";
        document.querySelectorAll(".payment-option").forEach((op) => {
            op.classList.toggle("payment-option-active", op.querySelector("input").checked);
        });
    }
    document.querySelectorAll('input[name="metodo"]').forEach((r) => r.addEventListener("change", mostrarMetodo));
    mostrarMetodo();

    id("comprobante").addEventListener("change", () => {
        id("datos-factura").hidden = id("comprobante").value !== "factura";
    });

    /* Formato automático del número de tarjeta y vencimiento */
    id("tarjeta-numero").addEventListener("input", (e) => {
        const limpio = e.target.value.replace(/\D/g, "").slice(0, 19);
        e.target.value = limpio.replace(/(.{4})/g, "$1 ").trim();
    });
    id("tarjeta-vence").addEventListener("input", (e) => {
        const limpio = e.target.value.replace(/\D/g, "").slice(0, 4);
        e.target.value = limpio.length > 2 ? limpio.slice(0, 2) + "/" + limpio.slice(2) : limpio;
    });

    /* Cupón */
    if (cuponActual()) id("cupon").value = cuponActual().codigo;
    id("btn-cupon").addEventListener("click", () => {
        const r = aplicarCupon(id("cupon").value);
        id("mensaje-cupon").textContent = r.mensaje;
        id("mensaje-cupon").className = r.ok ? "summary-ok" : "summary-error";
        pintarTotales();
    });

    id("form-pago").addEventListener("submit", (e) => {
        e.preventDefault();
        const metodo = document.querySelector('input[name="metodo"]:checked').value;
        const validos = [];

        if (metodo === "tarjeta") {
            validos.push(
                marcarCampo(id("tarjeta-numero"), VALIDAR.tarjeta(id("tarjeta-numero").value), "Número de tarjeta no válido."),
                marcarCampo(id("tarjeta-nombre"), id("tarjeta-nombre").value.trim().length >= 3, "Escribe el nombre como aparece en la tarjeta."),
                marcarCampo(id("tarjeta-vence"), VALIDAR.vencimiento(id("tarjeta-vence").value), "Fecha MM/AA vencida o no válida."),
                marcarCampo(id("tarjeta-cvv"), VALIDAR.cvv(id("tarjeta-cvv").value), "El CVV tiene 3 o 4 dígitos.")
            );
        }
        const comprobante = id("comprobante").value;
        validos.push(marcarCampo(id("comprobante"), comprobante !== "", "Selecciona un tipo de comprobante."));
        if (comprobante === "factura") {
            validos.push(
                marcarCampo(id("ruc"), VALIDAR.ruc(id("ruc").value), "El RUC tiene 11 dígitos y empieza con 10 o 20."),
                marcarCampo(id("razon-social"), id("razon-social").value.trim().length >= 3, "Escribe la razón social.")
            );
        }
        validos.push(marcarCampo(id("acepto"), id("acepto").checked, "Debes aceptar los términos y la política de garantía."));

        if (validos.includes(false)) {
            const primero = document.querySelector('[aria-invalid="true"]');
            if (primero) primero.focus();
            return;
        }

        const numero = id("tarjeta-numero").value.replace(/\s/g, "");
        crearPedido({
            metodo,
            detalle: metodo === "tarjeta" ? `Tarjeta terminada en ${numero.slice(-4)}` : "PayPal",
            comprobante: comprobante === "factura" ? `Factura - RUC ${id("ruc").value.trim()}` : "Boleta electrónica"
        });
        borrarStorage(CLAVES.metodo);
        location.href = "pasarela-confirmacion.html";
    });

    id("btn-finalizar").addEventListener("click", () => id("form-pago").requestSubmit());
}

/* ---------- 4. Confirmación (4.3) ---------- */
function iniciarConfirmacion() {
    const pedido = ultimoPedido();
    if (!pedido) {
        id("confirmacion").innerHTML = `
            <div class="summary-header">
                <h3>checkout / confirmación</h3>
                <h2>aún no tienes pedidos</h2>
                <p><a href="productos.html">Ir a la tienda</a></p>
            </div>`;
        return;
    }
    const d = pedido.datos || {};
    id("pedido-numero").textContent = pedido.numero;
    id("pedido-correo").textContent = d.correo || "tu correo";
    id("pedido-productos").innerHTML = pedido.items.map((i) => {
        const p = buscarProducto(i.codigo);
        return productoHTML({ producto: p || { nombre: i.nombre, descripcion: "", codigo: i.codigo, marca: "" }, cantidad: i.cantidad, importe: i.importe });
    }).join("");
    id("pedido-nombre").textContent = `${d.nombres || ""} ${d.apellidos || ""}`;
    id("pedido-direccion").textContent = `${d.direccion || ""}, ${d.distrito || ""} - Lima`;
    id("pedido-entrega").textContent = `Entrega estimada: ${textoEnvio(d.distrito || "Miraflores")}`;
    id("pedido-pago").textContent = pedido.pago.detalle;
    id("pedido-comprobante").textContent = pedido.pago.comprobante;
    id("pedido-subtotal").textContent = formatoSoles(pedido.subtotal);
    id("pedido-descuento").textContent = pedido.descuento ? `- ${formatoSoles(pedido.descuento)}` : formatoSoles(0);
    id("pedido-envio").textContent = pedido.envio ? formatoSoles(pedido.envio) : "Gratis";
    id("pedido-total").textContent = formatoSoles(pedido.total);
    id("pedido-igv").textContent = `IGV (18 %) incluido: ${formatoSoles(pedido.igv)}`;
}

document.addEventListener("DOMContentLoaded", () => {
    if (paso === "resumen") iniciarResumen();
    if (paso === "datos") iniciarDatos();
    if (paso === "pago") iniciarPago();
    if (paso === "confirmacion") iniciarConfirmacion();
});
