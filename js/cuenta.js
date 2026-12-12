/* =========================================================
   MUNDO TECH - Inicio de sesión y registro (sitemap 5)
   5.1 login.html               5.2 registro.html
   5.3 registro-confirmar.html  5.4 cuenta-confirmada.html
   ---------------------------------------------------------
   Demo sin servidor: el "correo con el código" se simula
   mostrando el código en pantalla.
   ========================================================= */

const pagina = document.body.dataset.pagina;
const $id = (id) => document.getElementById(id);

function nuevoCodigo() {
    return String(Math.floor(100000 + Math.random() * 900000));
}

function leerRegistro() {
    return leerStorage(CLAVES.registro, null);
}

/* ---------- 5.1 Login ---------- */
function iniciarLogin() {
    const sesion = sesionActual();
    if (sesion) {
        $id("form-login").hidden = true;
        $id("sesion-activa").hidden = false;
        $id("sesion-correo").textContent = sesion.correo;
    }

    $id("btn-cerrar-sesion").addEventListener("click", () => {
        cerrarSesion();
        location.reload();
    });

    $id("form-login").addEventListener("submit", (e) => {
        e.preventDefault();
        const correo = $id("login-correo");
        const clave = $id("login-clave");
        const ok1 = marcarCampo(correo, VALIDAR.correo(correo.value), "Escribe un correo válido.");
        const ok2 = marcarCampo(clave, clave.value.length > 0, "Escribe tu contraseña.");
        if (!ok1 || !ok2) return;

        if (!validarUsuario(correo.value, clave.value)) {
            marcarCampo(clave, false, "Correo o contraseña incorrectos.");
            return;
        }
        iniciarSesion(correo.value, $id("login-recordar").checked);
        mostrarAviso("¡Bienvenido de nuevo!");
        setTimeout(() => { location.href = parametroUrl("volver") || "index.html"; }, 800);
    });

    document.querySelectorAll("[data-red]").forEach((boton) => {
        boton.addEventListener("click", () => {
            mostrarAviso(`El acceso con ${boton.dataset.red} estará disponible pronto. Usa tu correo por ahora.`, "fa-info-circle");
        });
    });
}

/* ---------- 5.2 Registro: enviar código ---------- */
function iniciarRegistro() {
    const recuperar = parametroUrl("recuperar") === "1";
    if (recuperar) {
        $id("registro-titulo").textContent = "Recuperar contraseña";
        $id("registro-subtitulo").textContent = "Te enviaremos un código para que crees una nueva contraseña.";
    }

    $id("form-registro").addEventListener("submit", (e) => {
        e.preventDefault();
        const correo = $id("registro-correo");
        if (!marcarCampo(correo, VALIDAR.correo(correo.value), "Escribe un correo válido.")) return;

        const existe = Boolean(leerUsuarios()[correo.value.trim().toLowerCase()]);
        if (!recuperar && existe) {
            marcarCampo(correo, false, "Este correo ya tiene una cuenta. Inicia sesión.");
            return;
        }
        if (recuperar && !existe) {
            marcarCampo(correo, false, "No encontramos una cuenta con este correo.");
            return;
        }

        guardarStorage(CLAVES.registro, {
            correo: correo.value.trim().toLowerCase(),
            codigo: nuevoCodigo(),
            modo: recuperar ? "recuperar" : "registro",
            novedades: $id("registro-novedades").checked
        });
        location.href = "registro-confirmar.html";
    });
}

/* ---------- 5.3 Código y contraseña ---------- */
function iniciarConfirmar() {
    const registro = leerRegistro();
    if (!registro) {
        location.href = "registro.html";
        return;
    }

    function mostrarCodigo() {
        $id("correo-destino").textContent = registro.correo;
        $id("codigo-demo").textContent = registro.codigo;
    }
    mostrarCodigo();

    if (registro.modo === "recuperar") {
        $id("confirmar-titulo").textContent = "Nueva contraseña";
    }

    $id("btn-reenviar").addEventListener("click", () => {
        registro.codigo = nuevoCodigo();
        guardarStorage(CLAVES.registro, registro);
        mostrarCodigo();
        mostrarAviso("Te enviamos un nuevo código.", "fa-paper-plane");
    });

    $id("form-confirmar").addEventListener("submit", (e) => {
        e.preventDefault();
        const codigo = $id("confirmar-codigo");
        const clave = $id("confirmar-clave");
        const clave2 = $id("confirmar-clave2");

        const ok1 = marcarCampo(codigo, codigo.value.trim() === registro.codigo, "El código no coincide. Revísalo o pide uno nuevo.");
        const ok2 = marcarCampo(clave, VALIDAR.contrasena(clave.value), "Mínimo 8 caracteres, con al menos una letra y un número.");
        const ok3 = marcarCampo(clave2, clave2.value === clave.value && clave2.value !== "", "Las contraseñas no coinciden.");
        if (!ok1 || !ok2 || !ok3) return;

        guardarUsuario(registro.correo, clave.value);
        iniciarSesion(registro.correo, true);
        borrarStorage(CLAVES.registro);
        location.href = "cuenta-confirmada.html" + (registro.modo === "recuperar" ? "?recuperar=1" : "");
    });
}

/* ---------- 5.4 Usuario confirmado ---------- */
function iniciarConfirmada() {
    const sesion = sesionActual();
    if (sesion) $id("confirmada-correo").textContent = sesion.correo;
    if (parametroUrl("recuperar") === "1") {
        $id("confirmada-titulo").textContent = "¡Contraseña actualizada!";
        $id("cupon-bienvenida").hidden = true;
    }
}

/* Mostrar / ocultar contraseña */
document.addEventListener("click", (e) => {
    const boton = e.target.closest("[data-ver-clave]");
    if (!boton) return;
    const input = $id(boton.dataset.verClave);
    const visible = input.type === "text";
    input.type = visible ? "password" : "text";
    boton.textContent = visible ? "Mostrar" : "Ocultar";
});

document.addEventListener("DOMContentLoaded", () => {
    if (pagina === "login") iniciarLogin();
    if (pagina === "registro") iniciarRegistro();
    if (pagina === "confirmar") iniciarConfirmar();
    if (pagina === "confirmada") iniciarConfirmada();
});
