/* =========================================================
   MUNDO TECH - Páginas informativas
   - Formulario de contacto (contacto.html)
   - Botón para borrar los datos guardados (cookies.html)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-contacto");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const nombre = document.getElementById("contacto-nombre");
            const correo = document.getElementById("contacto-correo");
            const mensaje = document.getElementById("contacto-mensaje");
            const acepto = document.getElementById("contacto-acepto");

            const ok1 = marcarCampo(nombre, nombre.value.trim().length >= 3, "Escribe tu nombre completo.");
            const ok2 = marcarCampo(correo, VALIDAR.correo(correo.value), "Escribe un correo válido.");
            const ok3 = marcarCampo(mensaje, mensaje.value.trim().length >= 10, "Cuéntanos un poco más (mínimo 10 caracteres).");
            const ok4 = marcarCampo(acepto, acepto.checked, "Debes aceptar la política de privacidad.");
            if (!ok1 || !ok2 || !ok3 || !ok4) return;

            form.reset();
            document.getElementById("mensaje-enviado").hidden = false;
        });
    }

    const borrar = document.getElementById("btn-borrar-datos");
    if (borrar) {
        borrar.addEventListener("click", () => {
            Object.values(CLAVES).forEach(borrarStorage);
            document.dispatchEvent(new CustomEvent("carrito-actualizado"));
            mostrarAviso("Listo: borramos tus datos de este navegador.", "fa-trash-alt");
        });
    }
});
