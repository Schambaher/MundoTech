/* =========================================================
   MUNDO TECH - Carrito de compras (diseño de Angie Salvatierra)
   Sitemap 3: resumen del pedido, código de descuento,
   subtotal, IGV, descuento y total, botones Pagar / PayPal.
   ========================================================= */

/* Formato del diseño original: 1.399,00 -> se muestra "S/ 1,399.00" */
const soles = (monto) => formatoSoles(monto);

function articuloHTML(item) {
    const p = item.producto;
    return `
            <article class="article_carrito">
                <a href="${urlProducto(p.codigo)}" class="foto_carrito">
                    ${p.imagen ? `<img src="${escapar(p.imagen)}" alt="${escapar(p.nombre)}">` : `<span class="sin_foto">${escapar(p.marca)}</span>`}
                </a>

                <div class="seccion_producto">
                <span>${escapar(p.marca)}</span>
                <h3><a href="${urlProducto(p.codigo)}">${escapar(p.nombre)}</a></h3>
                <p>SKU:${p.codigo}</p>
                <p>
                    <span>${soles(p.precio)}</span>
                    ${p.precioAnterior ? `<span>${soles(p.precioAnterior)}</span>` : ""}
                </p>
                </div>

                <div class="seccion_cantidad">

                    <div class="cantidad">
                    <button data-menos="${p.codigo}" aria-label="Quitar uno" ${item.cantidad <= 1 ? "disabled" : ""}>-</button>
                    <span>${item.cantidad}</span>
                    <button data-mas="${p.codigo}" aria-label="Agregar uno" ${item.cantidad >= p.stock ? "disabled" : ""}>+</button>
                    </div>

                    <strong class="importe">${soles(item.importe)}</strong>

                    <a href="#" data-eliminar="${p.codigo}">Eliminar</a>

                </div>

            </article>`;
}

function render() {
    const t = calcularTotales();
    const lista = document.getElementById("lista-carrito");

    if (t.items.length === 0) {
        lista.innerHTML = `
            <article class="article_carrito carrito_vacio">
                <div class="seccion_producto">
                <h3>Tu carrito está vacío</h3>
                <p>Agrega productos desde la tienda para verlos aquí.</p>
                <p><a href="productos.html">Ir a la tienda</a></p>
                </div>
            </article>`;
    } else {
        lista.innerHTML = t.items.map(articuloHTML).join("");
    }

    document.getElementById("resumen-cantidad").textContent = `${t.unidades} ${t.unidades === 1 ? "producto" : "productos"}`;
    document.getElementById("resumen-subtotal").textContent = soles(t.subtotal);
    document.getElementById("fila-descuento").hidden = !t.cupon;
    document.getElementById("resumen-descuento").textContent = t.cupon ? `- ${soles(t.descuento)}` : "";
    document.getElementById("etiqueta-descuento").textContent = t.cupon ? `Descuento (${t.cupon.codigo})` : "Descuento";
    document.getElementById("resumen-envio").textContent = t.items.length === 0 ? "-" : (t.envio === 0 ? "Gratis" : soles(t.envio));
    document.getElementById("resumen-igv").textContent = soles(t.igv);
    document.getElementById("resumen-total").textContent = soles(t.total);

    const vacio = t.items.length === 0;
    document.getElementById("btn-pagar").disabled = vacio;
    document.getElementById("btn-paypal").disabled = vacio;

    const cupon = document.getElementById("input-cupon");
    if (t.cupon && !cupon.value) cupon.value = t.cupon.codigo;
}

document.addEventListener("click", (e) => {
    const menos = e.target.closest("[data-menos]");
    const mas = e.target.closest("[data-mas]");
    const eliminar = e.target.closest("[data-eliminar]");
    const carrito = leerCarrito();

    if (menos) cambiarCantidad(menos.dataset.menos, carrito[menos.dataset.menos] - 1);
    if (mas) cambiarCantidad(mas.dataset.mas, carrito[mas.dataset.mas] + 1);
    if (eliminar) {
        e.preventDefault();
        quitarDelCarrito(eliminar.dataset.eliminar);
    }
    if (menos || mas || eliminar) render();

    /* Botones vacíos: no navegar */
    const boton = e.target.closest("#btn-pagar, #btn-paypal");
    if (boton && boton.disabled) e.preventDefault();
});

/* El botón contiene un enlace: si se hace click fuera del texto, igual navega */
["btn-pagar", "btn-paypal"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => {
        const boton = e.currentTarget;
        if (boton.disabled) return;
        if (!e.target.closest("a")) location.href = boton.querySelector("a").getAttribute("href");
    });
});

document.getElementById("form-cupon").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("input-cupon");
    const mensaje = document.getElementById("mensaje-cupon");
    if (input.value.trim() === "" && cuponActual()) {
        quitarCupon();
        mensaje.textContent = "Código retirado.";
    } else {
        const resultado = aplicarCupon(input.value);
        mensaje.textContent = resultado.mensaje;
        mensaje.className = resultado.ok ? "ok" : "error";
        if (resultado.ok) input.value = input.value.trim().toUpperCase();
    }
    render();
});

document.addEventListener("DOMContentLoaded", render);
