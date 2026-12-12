/* =========================================================
   MUNDO TECH - Datos del catálogo
   Fuente: PA1 > 3.12 Catálogo de productos (MT-001 a MT-053)
   ---------------------------------------------------------
   - precio: precio final en soles (S/)
   - precioAnterior: si existe, el producto está en oferta
   - stock: unidades disponibles (0 = agotado)
   - icono: (opcional) ícono propio; si no, usa el de la subcategoría
   - imagen: (opcional) ruta a una foto real, por ejemplo
             "imagenes/productos/MT-001.jpg". Si está vacía se
             muestra el ícono como imagen de referencia.
   ========================================================= */

const CATEGORIAS = [
    {
        id: "audio",
        nombre: "Audio",
        icono: "fa-headphones",
        descripcion: "Audífonos, micrófonos y parlantes para escuchar y crear contenido con la mejor calidad.",
        subcategorias: [
            { id: "audifonos", nombre: "Audífonos", icono: "fa-headphones" },
            { id: "microfonos", nombre: "Micrófonos", icono: "fa-microphone" },
            { id: "podcast", nombre: "Podcast", icono: "fa-podcast" },
            { id: "parlantes", nombre: "Parlantes", icono: "fa-volume-up" }
        ]
    },
    {
        id: "celulares",
        nombre: "Celulares",
        icono: "fa-mobile-alt",
        descripcion: "Smartphones, tablets, smartwatches y todos los accesorios para tu día a día.",
        subcategorias: [
            { id: "celulares", nombre: "Celulares", icono: "fa-mobile-alt" },
            { id: "chips-esim", nombre: "Chips y eSIM", icono: "fa-sim-card" },
            { id: "baterias", nombre: "Baterías", icono: "fa-battery-full" },
            { id: "cables", nombre: "Cables", icono: "fa-plug" },
            { id: "tablets-smartwatches", nombre: "Tablets y smartwatches", icono: "fa-tablet-alt" }
        ]
    },
    {
        id: "gamer",
        nombre: "Gamer",
        icono: "fa-gamepad",
        descripcion: "Consolas, laptops gamer y periféricos para jugar al máximo rendimiento.",
        subcategorias: [
            { id: "consolas", nombre: "Consolas", icono: "fa-gamepad" },
            { id: "laptops-gamer", nombre: "Laptops gamer", icono: "fa-laptop-code" },
            { id: "accesorios-gamer", nombre: "Accesorios gamer", icono: "fa-keyboard" }
        ]
    },
    {
        id: "computadoras",
        nombre: "Computadoras",
        icono: "fa-laptop",
        descripcion: "Laptops, PCs de escritorio y accesorios para estudiar, trabajar y crear.",
        subcategorias: [
            { id: "laptops", nombre: "Laptops", icono: "fa-laptop" },
            { id: "pc-escritorio", nombre: "PC de escritorio", icono: "fa-desktop" },
            { id: "accesorios-computo", nombre: "Accesorios de cómputo", icono: "fa-mouse" }
        ]
    },
    {
        id: "smart-home",
        nombre: "Smart Home",
        icono: "fa-home",
        descripcion: "Convierte tu casa en un hogar inteligente: parlantes, cámaras, focos y enchufes Wi-Fi.",
        subcategorias: []
    },
    {
        id: "electrodomesticos",
        nombre: "Electrodomésticos",
        icono: "fa-blender",
        descripcion: "Televisores, cocina y limpieza con tecnología que te hace la vida más fácil.",
        subcategorias: [
            { id: "televisores", nombre: "Televisores", icono: "fa-tv" },
            { id: "cocina", nombre: "Cocina", icono: "fa-blender" },
            { id: "limpieza", nombre: "Limpieza", icono: "fa-broom" }
        ]
    }
];

const PRODUCTOS = [
    /* ---------- AUDIO ---------- */
    { codigo: "MT-001", nombre: "Sony WH-1000XM5", marca: "Sony", categoria: "audio", subcategoria: "audifonos", precio: 1399, precioAnterior: 1699, stock: 12, descripcion: "Audífonos inalámbricos over-ear con cancelación de ruido líder y hasta 30 horas de batería." },
    { codigo: "MT-002", nombre: "JBL Tune 520BT", marca: "JBL", categoria: "audio", subcategoria: "audifonos", precio: 199, precioAnterior: 229, stock: 25, descripcion: "Audífonos on-ear Bluetooth 5.3 con sonido JBL Pure Bass y hasta 57 horas de batería." },
    { codigo: "MT-003", nombre: "Apple AirPods Pro (2.ª gen) USB-C", marca: "Apple", categoria: "audio", subcategoria: "audifonos", precio: 1049, precioAnterior: 1199, stock: 8, descripcion: "Audífonos in-ear con cancelación activa de ruido, audio espacial y estuche de carga USB-C." },
    { codigo: "MT-004", nombre: "Shure MV7+", marca: "Shure", categoria: "audio", subcategoria: "microfonos", precio: 1199, precioAnterior: null, stock: 4, descripcion: "Micrófono dinámico híbrido USB-C / XLR, ideal para podcast, streaming y locución." },
    { codigo: "MT-005", nombre: "Rode Wireless GO II (kit dual)", marca: "Rode", categoria: "audio", subcategoria: "microfonos", precio: 1099, precioAnterior: 1299, stock: 6, descripcion: "Sistema de micrófonos inalámbricos con dos transmisores y un receptor para grabar entrevistas." },
    { codigo: "MT-006", nombre: "Boya BY-M1", marca: "Boya", categoria: "audio", subcategoria: "podcast", precio: 39, precioAnterior: null, stock: 40, descripcion: "Micrófono de solapa con cable de 6 m y conector de 3.5 mm para celular, cámara o PC." },
    { codigo: "MT-007", nombre: "Behringer Xenyx Q802USB", marca: "Behringer", categoria: "audio", subcategoria: "podcast", precio: 429, precioAnterior: null, stock: 3, descripcion: "Mezcladora de 8 entradas con interfaz de audio USB para grabar tu podcast." },
    { codigo: "MT-008", nombre: "JBL Flip 6", marca: "JBL", categoria: "audio", subcategoria: "parlantes", precio: 449, precioAnterior: 549, stock: 18, descripcion: "Parlante portátil Bluetooth resistente al agua y polvo (IP67) con 12 horas de batería." },
    { codigo: "MT-009", nombre: "JBL PartyBox 110", marca: "JBL", categoria: "audio", subcategoria: "parlantes", precio: 1699, precioAnterior: null, stock: 5, descripcion: "Parlante para fiestas de 160 W con luces sincronizadas y entrada para micrófono y guitarra." },
    { codigo: "MT-010", nombre: "Pioneer TS-A1670F", marca: "Pioneer", categoria: "audio", subcategoria: "parlantes", precio: 349, precioAnterior: null, stock: 9, descripcion: "Par de parlantes coaxiales de 3 vías de 6.5\" para auto, hasta 320 W de potencia máxima." },

    /* ---------- CELULARES ---------- */
    { codigo: "MT-011", nombre: "Samsung Galaxy S25 256 GB", marca: "Samsung", categoria: "celulares", subcategoria: "celulares", precio: 3799, precioAnterior: 4299, stock: 10, descripcion: "Pantalla Dynamic AMOLED 2X de 6.2\", procesador Snapdragon 8 Elite y Galaxy AI." },
    { codigo: "MT-012", nombre: "Apple iPhone 16 128 GB", marca: "Apple", categoria: "celulares", subcategoria: "celulares", precio: 4199, precioAnterior: null, stock: 7, descripcion: "Chip A18, pantalla Super Retina XDR de 6.1\" y nuevo botón Control de Cámara." },
    { codigo: "MT-013", nombre: "Xiaomi Redmi Note 14 Pro 256 GB", marca: "Xiaomi", categoria: "celulares", subcategoria: "celulares", precio: 1299, precioAnterior: 1499, stock: 22, descripcion: "Pantalla AMOLED de 6.67\", cámara principal de 200 MP y carga rápida." },
    { codigo: "MT-014", nombre: "Chip prepago 5G con datos", marca: "Multioperador", categoria: "celulares", subcategoria: "chips-esim", precio: 5, precioAnterior: null, stock: 150, descripcion: "Chip prepago compatible con redes 5G, incluye paquete de datos de bienvenida." },
    { codigo: "MT-015", nombre: "eSIM de datos Perú, 10 GB", marca: "Multioperador", categoria: "celulares", subcategoria: "chips-esim", precio: 29, precioAnterior: null, stock: 99, descripcion: "eSIM digital con 10 GB de datos, se activa al instante escaneando un código QR." },
    { codigo: "MT-016", nombre: "Anker PowerCore 10000 mAh", marca: "Anker", categoria: "celulares", subcategoria: "baterias", precio: 119, precioAnterior: null, stock: 30, descripcion: "Batería externa compacta de 10 000 mAh, carga un celular más de dos veces." },
    { codigo: "MT-017", nombre: "Baseus Adaman2 15000 mAh 30 W", marca: "Baseus", categoria: "celulares", subcategoria: "baterias", precio: 169, precioAnterior: 199, stock: 14, descripcion: "Power bank con carga rápida de 30 W y pantalla digital que muestra la carga restante." },
    { codigo: "MT-018", nombre: "Xiaomi Power Bank 3 20000 mAh", marca: "Xiaomi", categoria: "celulares", subcategoria: "baterias", precio: 139, precioAnterior: null, stock: 0, descripcion: "Batería de 20 000 mAh con doble salida USB y carga rápida." },
    { codigo: "MT-019", nombre: "Anker Cable USB-C a USB-C 1.8 m", marca: "Anker", categoria: "celulares", subcategoria: "cables", precio: 59, precioAnterior: null, stock: 45, descripcion: "Cable trenzado USB-C de 1.8 m, resistente y compatible con carga rápida." },
    { codigo: "MT-020", nombre: "Apple Cable USB-C a Lightning 1 m", marca: "Apple", categoria: "celulares", subcategoria: "cables", precio: 99, precioAnterior: null, stock: 20, descripcion: "Cable original Apple para cargar y sincronizar iPhone y AirPods con conector Lightning." },
    { codigo: "MT-021", nombre: "Ugreen Cable Micro USB 1 m", marca: "Ugreen", categoria: "celulares", subcategoria: "cables", precio: 25, precioAnterior: null, stock: 60, descripcion: "Cable Micro USB de 1 m para carga y transferencia de datos." },
    { codigo: "MT-022", nombre: "Apple iPad (10.ª gen) 64 GB Wi-Fi", marca: "Apple", categoria: "celulares", subcategoria: "tablets-smartwatches", precio: 1699, precioAnterior: 1899, stock: 6, descripcion: "Pantalla Liquid Retina de 10.9\", chip A14 Bionic y cámara frontal horizontal." },
    { codigo: "MT-023", nombre: "Samsung Galaxy Tab A9+ 64 GB", marca: "Samsung", categoria: "celulares", subcategoria: "tablets-smartwatches", precio: 899, precioAnterior: null, stock: 11, descripcion: "Tablet con pantalla de 11\" a 90 Hz y cuatro parlantes para estudiar y ver series." },
    { codigo: "MT-024", nombre: "Xiaomi Smart Band 9", marca: "Xiaomi", categoria: "celulares", subcategoria: "tablets-smartwatches", precio: 169, precioAnterior: null, stock: 35, icono: "fa-heartbeat", descripcion: "Pulsera inteligente con pantalla AMOLED, monitoreo de salud y hasta 21 días de batería." },
    { codigo: "MT-025", nombre: "Apple Watch SE (2.ª gen) 40 mm", marca: "Apple", categoria: "celulares", subcategoria: "tablets-smartwatches", precio: 1099, precioAnterior: null, stock: 2, icono: "fa-clock", descripcion: "Smartwatch con detección de caídas y choques, seguimiento de actividad y notificaciones." },

    /* ---------- GAMER ---------- */
    { codigo: "MT-026", nombre: "PlayStation 5 Slim con lectora", marca: "Sony", categoria: "gamer", subcategoria: "consolas", precio: 2599, precioAnterior: 2899, stock: 9, descripcion: "Consola PS5 Slim con lectora de discos, SSD de 1 TB y control DualSense." },
    { codigo: "MT-027", nombre: "Nintendo Switch OLED", marca: "Nintendo", categoria: "gamer", subcategoria: "consolas", precio: 1549, precioAnterior: null, stock: 7, descripcion: "Consola híbrida con pantalla OLED de 7\" para jugar en la TV o en modo portátil." },
    { codigo: "MT-028", nombre: "Xbox Series S 512 GB", marca: "Microsoft", categoria: "gamer", subcategoria: "consolas", precio: 1449, precioAnterior: null, stock: 0, descripcion: "Consola totalmente digital, juegos en 1440p hasta 120 FPS." },
    { codigo: "MT-029", nombre: "ASUS TUF Gaming F15 RTX 4050", marca: "ASUS", categoria: "gamer", subcategoria: "laptops-gamer", precio: 4499, precioAnterior: 4999, stock: 4, descripcion: "Laptop gamer con NVIDIA GeForce RTX 4050 y pantalla de 15.6\" a 144 Hz." },
    { codigo: "MT-030", nombre: "Lenovo LOQ 15 RTX 4050", marca: "Lenovo", categoria: "gamer", subcategoria: "laptops-gamer", precio: 4299, precioAnterior: null, stock: 5, descripcion: "Laptop gamer con GeForce RTX 4050, pantalla de 15.6\" a 144 Hz y buena refrigeración." },
    { codigo: "MT-031", nombre: "Logitech G502 Hero", marca: "Logitech", categoria: "gamer", subcategoria: "accesorios-gamer", precio: 179, precioAnterior: 229, stock: 28, icono: "fa-mouse", descripcion: "Mouse gamer con sensor HERO 25K, 11 botones programables y pesos ajustables." },
    { codigo: "MT-032", nombre: "Razer BlackWidow V4 X", marca: "Razer", categoria: "gamer", subcategoria: "accesorios-gamer", precio: 549, precioAnterior: null, stock: 8, descripcion: "Teclado mecánico con switches Razer Green, iluminación RGB y teclas macro." },
    { codigo: "MT-033", nombre: "HyperX Cloud II", marca: "HyperX", categoria: "gamer", subcategoria: "accesorios-gamer", precio: 349, precioAnterior: null, stock: 15, icono: "fa-headset", descripcion: "Audífonos gamer con sonido envolvente 7.1 virtual y micrófono desmontable." },
    { codigo: "MT-034", nombre: "Sony DualSense", marca: "Sony", categoria: "gamer", subcategoria: "accesorios-gamer", precio: 319, precioAnterior: null, stock: 1, icono: "fa-gamepad", descripcion: "Control inalámbrico para PS5 con retroalimentación háptica y gatillos adaptativos." },

    /* ---------- COMPUTADORAS ---------- */
    { codigo: "MT-035", nombre: "ASUS Vivobook 15 Intel Core i5", marca: "ASUS", categoria: "computadoras", subcategoria: "laptops", precio: 2499, precioAnterior: 2799, stock: 10, descripcion: "Intel Core i5, 16 GB de RAM, SSD de 512 GB y pantalla Full HD de 15.6\"." },
    { codigo: "MT-036", nombre: "Lenovo IdeaPad Slim 3 Ryzen 5", marca: "Lenovo", categoria: "computadoras", subcategoria: "laptops", precio: 2199, precioAnterior: null, stock: 13, descripcion: "AMD Ryzen 5, SSD de 512 GB y pantalla Full HD de 15.6\" en un diseño delgado." },
    { codigo: "MT-037", nombre: "HP Pavilion 15 Intel Core i7", marca: "HP", categoria: "computadoras", subcategoria: "laptops", precio: 3599, precioAnterior: null, stock: 3, descripcion: "Intel Core i7, 16 GB de RAM y SSD de 512 GB para trabajo y edición." },
    { codigo: "MT-038", nombre: "Apple MacBook Air 13\" M3", marca: "Apple", categoria: "computadoras", subcategoria: "laptops", precio: 4999, precioAnterior: null, stock: 6, descripcion: "Chip M3, pantalla Liquid Retina de 13.6\" y hasta 18 horas de batería." },
    { codigo: "MT-039", nombre: "HP Pavilion Desktop Core i5", marca: "HP", categoria: "computadoras", subcategoria: "pc-escritorio", precio: 2899, precioAnterior: null, stock: 4, descripcion: "PC de escritorio con Intel Core i5, SSD de 512 GB y Windows 11." },
    { codigo: "MT-040", nombre: "Lenovo IdeaCentre AIO 3 24\"", marca: "Lenovo", categoria: "computadoras", subcategoria: "pc-escritorio", precio: 2699, precioAnterior: 2999, stock: 5, descripcion: "Computadora todo en uno con pantalla Full HD de 23.8\" y diseño sin bordes." },
    { codigo: "MT-041", nombre: "Logitech MX Master 3S", marca: "Logitech", categoria: "computadoras", subcategoria: "accesorios-computo", precio: 429, precioAnterior: null, stock: 16, descripcion: "Mouse inalámbrico de alta precisión con clics silenciosos y sensor de 8000 DPI." },
    { codigo: "MT-042", nombre: "LG 24MR400 Monitor IPS 24\"", marca: "LG", categoria: "computadoras", subcategoria: "accesorios-computo", precio: 449, precioAnterior: 499, stock: 12, icono: "fa-desktop", descripcion: "Monitor IPS Full HD de 24\" a 100 Hz con AMD FreeSync." },
    { codigo: "MT-043", nombre: "Logitech K380", marca: "Logitech", categoria: "computadoras", subcategoria: "accesorios-computo", precio: 159, precioAnterior: null, stock: 24, icono: "fa-keyboard", descripcion: "Teclado Bluetooth compacto que se conecta hasta con 3 dispositivos a la vez." },

    /* ---------- SMART HOME ---------- */
    { codigo: "MT-044", nombre: "Amazon Echo Dot (5.ª gen)", marca: "Amazon", categoria: "smart-home", subcategoria: "", precio: 249, precioAnterior: 279, stock: 19, icono: "fa-microphone-alt", descripcion: "Parlante inteligente con Alexa para controlar tu casa con la voz." },
    { codigo: "MT-045", nombre: "TP-Link Tapo C200", marca: "TP-Link", categoria: "smart-home", subcategoria: "", precio: 119, precioAnterior: null, stock: 21, icono: "fa-video", descripcion: "Cámara de seguridad Wi-Fi 1080p con giro 360° y visión nocturna." },
    { codigo: "MT-046", nombre: "TP-Link Tapo L530E", marca: "TP-Link", categoria: "smart-home", subcategoria: "", precio: 59, precioAnterior: null, stock: 33, icono: "fa-lightbulb", descripcion: "Foco inteligente Wi-Fi multicolor, se controla desde el celular o por voz." },
    { codigo: "MT-047", nombre: "TP-Link Tapo P100", marca: "TP-Link", categoria: "smart-home", subcategoria: "", precio: 49, precioAnterior: null, stock: 2, icono: "fa-plug", descripcion: "Mini enchufe inteligente Wi-Fi con horarios y control remoto." },

    /* ---------- ELECTRODOMÉSTICOS ---------- */
    { codigo: "MT-048", nombre: "Samsung Smart TV 55\" Crystal UHD 4K", marca: "Samsung", categoria: "electrodomesticos", subcategoria: "televisores", precio: 1999, precioAnterior: 2399, stock: 7, descripcion: "Televisor 4K de 55\" con procesador Crystal 4K, HDR y sistema Tizen." },
    { codigo: "MT-049", nombre: "Xiaomi Smart TV A 43\" Full HD", marca: "Xiaomi", categoria: "electrodomesticos", subcategoria: "televisores", precio: 1099, precioAnterior: null, stock: 9, descripcion: "Televisor Full HD de 43\" con Google TV y control por voz." },
    { codigo: "MT-050", nombre: "Philips Airfryer Essential 4.1 L", marca: "Philips", categoria: "electrodomesticos", subcategoria: "cocina", precio: 349, precioAnterior: 399, stock: 14, icono: "fa-fire-alt", descripcion: "Freidora de aire de 4.1 L con tecnología Rapid Air, cocina con hasta 90 % menos grasa." },
    { codigo: "MT-051", nombre: "Oster Licuadora BLSTMG 600 W", marca: "Oster", categoria: "electrodomesticos", subcategoria: "cocina", precio: 249, precioAnterior: null, stock: 17, descripcion: "Licuadora de 600 W con vaso de vidrio y varias velocidades." },
    { codigo: "MT-053", nombre: "LG Microondas 20 L", marca: "LG", categoria: "electrodomesticos", subcategoria: "cocina", precio: 399, precioAnterior: null, stock: 8, icono: "fa-utensils", descripcion: "Horno microondas de 20 litros con menú de cocción automática." },
    { codigo: "MT-052", nombre: "Xiaomi Robot Vacuum E10", marca: "Xiaomi", categoria: "electrodomesticos", subcategoria: "limpieza", precio: 799, precioAnterior: 999, stock: 6, icono: "fa-robot", descripcion: "Robot aspirador y trapeador con 4000 Pa de succión y control desde la app." }
];

/* ---------------------------------------------------------
   Foto de cada producto: imagenes/productos/MT-xxx.jpg
   (créditos y licencias en imagenes/productos/CREDITOS.txt)
   MT-033 no tiene foto libre: se muestra su ícono.
   --------------------------------------------------------- */
const SIN_FOTO = ["MT-033"];
PRODUCTOS.forEach((p) => {
    if (!SIN_FOTO.includes(p.codigo)) p.imagen = "imagenes/productos/" + p.codigo + ".jpg";
});
