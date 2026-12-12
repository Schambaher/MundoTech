/* =========================================================
   MUNDO TECH - Ficha técnica de cada producto
   (PA1 > Detalle de producto > 3. Ficha técnica)
   ---------------------------------------------------------
   - specs: filas de la tabla de especificaciones.
     Claves con ícono propio: procesador, memoria, almacenamiento,
     pantalla, conectividad, bateria, peso, potencia, capacidad,
     compatibilidad, extra.
   - colores: variantes de color (opcional).
   - garantia: meses de garantía oficial.
   Datos referenciales: confirmar con la web del fabricante.
   ========================================================= */

const FICHAS = {
    /* ---------- AUDIO ---------- */
    "MT-001": { garantia: 12, colores: ["Negro", "Plata"], specs: { conectividad: "Bluetooth 5.2, multipunto, jack 3.5 mm", bateria: "Hasta 30 h con cancelación de ruido", extra: "Cancelación de ruido con 8 micrófonos", peso: "Aprox. 250 g" } },
    "MT-002": { garantia: 12, colores: ["Negro", "Azul", "Blanco"], specs: { conectividad: "Bluetooth 5.3", bateria: "Hasta 57 h", extra: "Sonido JBL Pure Bass, plegables", peso: "Aprox. 157 g" } },
    "MT-003": { garantia: 12, specs: { procesador: "Chip Apple H2", conectividad: "Bluetooth 5.3, estuche USB-C", bateria: "Hasta 6 h (30 h con estuche)", extra: "Cancelación activa de ruido y audio espacial" } },
    "MT-004": { garantia: 24, colores: ["Negro", "Blanco"], specs: { conectividad: "USB-C y XLR", extra: "Micrófono dinámico con auto nivel de voz", compatibilidad: "PC, Mac, interfaces de audio" } },
    "MT-005": { garantia: 12, specs: { conectividad: "Inalámbrico 2.4 GHz, USB-C, salida 3.5 mm", bateria: "Hasta 7 h", extra: "2 transmisores + 1 receptor, grabación interna", compatibilidad: "Cámaras, celulares y PC" } },
    "MT-006": { garantia: 6, specs: { conectividad: "Jack 3.5 mm (TRRS)", extra: "Micrófono omnidireccional de solapa, cable de 6 m", compatibilidad: "Celulares, cámaras y grabadoras" } },
    "MT-007": { garantia: 12, specs: { conectividad: "USB (interfaz de audio), XLR, línea", extra: "8 entradas, 2 previos de micrófono, ecualizador", potencia: "Alimentación externa" } },
    "MT-008": { garantia: 12, colores: ["Negro", "Azul", "Rojo"], specs: { conectividad: "Bluetooth 5.1", bateria: "Hasta 12 h", extra: "Resistente al agua y polvo IP67", peso: "Aprox. 550 g" } },
    "MT-009": { garantia: 12, specs: { potencia: "160 W", conectividad: "Bluetooth, USB, entradas de micrófono y guitarra", bateria: "Hasta 12 h", extra: "Luces sincronizadas con la música" } },
    "MT-010": { garantia: 12, specs: { potencia: "320 W máx. (50 W nominal)", extra: "Coaxial de 3 vías, 6.5\"", compatibilidad: "Puertas de auto con montaje de 16 cm" } },

    /* ---------- CELULARES ---------- */
    "MT-011": { garantia: 12, colores: ["Navy", "Icyblue", "Silver Shadow", "Mint"], specs: { procesador: "Snapdragon 8 Elite for Galaxy", memoria: "12 GB RAM", almacenamiento: "256 GB", pantalla: "6.2\" Dynamic AMOLED 2X, 120 Hz", conectividad: "5G, Wi-Fi 7, Bluetooth 5.4, USB-C", bateria: "4000 mAh, carga rápida 25 W" } },
    "MT-012": { garantia: 12, colores: ["Negro", "Blanco", "Rosa", "Verde azulado", "Ultramarino"], specs: { procesador: "Chip A18", almacenamiento: "128 GB", pantalla: "6.1\" Super Retina XDR OLED", conectividad: "5G, Wi-Fi 7, Bluetooth 5.3, USB-C", bateria: "Hasta 22 h de video", extra: "Cámara principal de 48 MP y Control de Cámara" } },
    "MT-013": { garantia: 12, colores: ["Negro", "Azul", "Morado"], specs: { memoria: "8 GB RAM", almacenamiento: "256 GB", pantalla: "6.67\" AMOLED, 120 Hz", conectividad: "Wi-Fi, Bluetooth, NFC, USB-C", bateria: "Batería de gran capacidad con carga rápida", extra: "Cámara principal de 200 MP" } },
    "MT-014": { garantia: 0, specs: { conectividad: "Compatible con 4G y 5G", extra: "Chip triple corte (estándar, micro y nano)", compatibilidad: "Celulares liberados" } },
    "MT-015": { garantia: 0, specs: { capacidad: "10 GB de datos", conectividad: "4G / 5G según cobertura", extra: "Activación por código QR", compatibilidad: "Celulares compatibles con eSIM" } },
    "MT-016": { garantia: 18, specs: { capacidad: "10 000 mAh", conectividad: "Salida USB-A, entrada micro USB / USB-C", peso: "Aprox. 180 g", extra: "Tamaño compacto" } },
    "MT-017": { garantia: 12, specs: { capacidad: "15 000 mAh", potencia: "Carga rápida de 30 W", conectividad: "USB-C y USB-A", extra: "Pantalla digital de carga" } },
    "MT-018": { garantia: 12, specs: { capacidad: "20 000 mAh", potencia: "Carga rápida de 18 W", conectividad: "2 salidas USB-A, entrada USB-C y micro USB", peso: "Aprox. 430 g" } },
    "MT-019": { garantia: 18, specs: { conectividad: "USB-C a USB-C", extra: "Cable trenzado de 1.8 m", potencia: "Compatible con carga rápida", compatibilidad: "Celulares, tablets y laptops USB-C" } },
    "MT-020": { garantia: 12, specs: { conectividad: "USB-C a Lightning", extra: "Cable original de 1 m", compatibilidad: "iPhone, iPad y AirPods con Lightning" } },
    "MT-021": { garantia: 6, specs: { conectividad: "USB-A a micro USB", extra: "Cable de 1 m", compatibilidad: "Celulares y accesorios micro USB" } },
    "MT-022": { garantia: 12, colores: ["Azul", "Rosa", "Amarillo", "Plata"], specs: { procesador: "Chip A14 Bionic", almacenamiento: "64 GB", pantalla: "10.9\" Liquid Retina", conectividad: "Wi-Fi 6, Bluetooth 5.2, USB-C", bateria: "Hasta 10 h", peso: "Aprox. 477 g" } },
    "MT-023": { garantia: 12, colores: ["Grafito", "Plata"], specs: { memoria: "4 GB RAM", almacenamiento: "64 GB (ampliable con microSD)", pantalla: "11\" a 90 Hz", conectividad: "Wi-Fi, Bluetooth, USB-C", bateria: "7040 mAh" } },
    "MT-024": { garantia: 12, colores: ["Negro", "Plata"], specs: { pantalla: "1.62\" AMOLED", conectividad: "Bluetooth 5.4", bateria: "Hasta 21 días", extra: "Frecuencia cardiaca, SpO2 y sueño, resistente al agua 5 ATM" } },
    "MT-025": { garantia: 12, colores: ["Medianoche", "Blanco estelar", "Plata"], specs: { procesador: "Chip S8", pantalla: "40 mm Retina OLED", conectividad: "Wi-Fi, Bluetooth, GPS", bateria: "Hasta 18 h", extra: "Detección de caídas y choques" } },

    /* ---------- GAMER ---------- */
    "MT-026": { garantia: 12, specs: { procesador: "AMD Zen 2 de 8 núcleos, GPU RDNA 2", almacenamiento: "SSD de 1 TB", conectividad: "Wi-Fi 6, Bluetooth 5.1, HDMI 2.1, USB-C", extra: "Lectora de discos Ultra HD Blu-ray, incluye DualSense" } },
    "MT-027": { garantia: 12, colores: ["Blanco", "Neón (azul y rojo)"], specs: { pantalla: "7\" OLED", almacenamiento: "64 GB (ampliable con microSD)", conectividad: "Wi-Fi, Bluetooth, dock con puerto LAN", bateria: "4.5 a 9 h" } },
    "MT-028": { garantia: 12, specs: { procesador: "AMD Zen 2 de 8 núcleos", almacenamiento: "SSD de 512 GB", conectividad: "Wi-Fi, HDMI 2.1, USB 3.1", extra: "Totalmente digital, hasta 1440p a 120 FPS" } },
    "MT-029": { garantia: 12, specs: { procesador: "Intel Core i5 / i7 (según modelo)", memoria: "16 GB RAM", almacenamiento: "SSD de 512 GB", pantalla: "15.6\" Full HD, 144 Hz", conectividad: "Wi-Fi 6, HDMI, USB-C, RJ45", extra: "NVIDIA GeForce RTX 4050 de 6 GB" } },
    "MT-030": { garantia: 12, specs: { procesador: "Intel Core i5 / AMD Ryzen 5 (según modelo)", memoria: "16 GB RAM", almacenamiento: "SSD de 512 GB", pantalla: "15.6\" Full HD, 144 Hz", conectividad: "Wi-Fi 6, HDMI, USB-C, RJ45", extra: "NVIDIA GeForce RTX 4050 de 6 GB" } },
    "MT-031": { garantia: 24, specs: { conectividad: "USB con cable", extra: "Sensor HERO 25K, 11 botones programables, pesos ajustables", peso: "Aprox. 121 g" } },
    "MT-032": { garantia: 12, specs: { conectividad: "USB con cable", extra: "Switches mecánicos Razer Green, RGB Chroma, 6 teclas macro", compatibilidad: "PC con Windows" } },
    "MT-033": { garantia: 24, colores: ["Rojo", "Gris"], specs: { conectividad: "USB y jack 3.5 mm", extra: "Sonido envolvente 7.1 virtual, micrófono desmontable", compatibilidad: "PC, PS5, Xbox y Switch", peso: "Aprox. 320 g" } },
    "MT-034": { garantia: 12, colores: ["Blanco", "Negro"], specs: { conectividad: "Bluetooth y USB-C", bateria: "Batería recargable integrada", extra: "Retroalimentación háptica y gatillos adaptativos", compatibilidad: "PS5 y PC" } },

    /* ---------- COMPUTADORAS ---------- */
    "MT-035": { garantia: 12, colores: ["Plata", "Azul"], specs: { procesador: "Intel Core i5", memoria: "16 GB RAM", almacenamiento: "SSD de 512 GB", pantalla: "15.6\" Full HD", conectividad: "Wi-Fi 6, Bluetooth, USB-C, HDMI", peso: "Aprox. 1.7 kg" } },
    "MT-036": { garantia: 12, specs: { procesador: "AMD Ryzen 5", memoria: "8 GB RAM", almacenamiento: "SSD de 512 GB", pantalla: "15.6\" Full HD", conectividad: "Wi-Fi, Bluetooth, USB-C, HDMI", peso: "Aprox. 1.6 kg" } },
    "MT-037": { garantia: 12, specs: { procesador: "Intel Core i7", memoria: "16 GB RAM", almacenamiento: "SSD de 512 GB", pantalla: "15.6\" Full HD", conectividad: "Wi-Fi 6, Bluetooth, USB-C, HDMI", peso: "Aprox. 1.7 kg" } },
    "MT-038": { garantia: 12, colores: ["Medianoche", "Blanco estelar", "Gris espacial", "Plata"], specs: { procesador: "Chip Apple M3", memoria: "8 GB de memoria unificada", almacenamiento: "SSD de 256 GB", pantalla: "13.6\" Liquid Retina", conectividad: "Wi-Fi 6E, 2 Thunderbolt, MagSafe", bateria: "Hasta 18 h", peso: "Aprox. 1.24 kg" } },
    "MT-039": { garantia: 12, specs: { procesador: "Intel Core i5", memoria: "8 GB RAM", almacenamiento: "SSD de 512 GB", conectividad: "Wi-Fi, Bluetooth, USB, HDMI", extra: "Windows 11, incluye teclado y mouse" } },
    "MT-040": { garantia: 12, specs: { procesador: "Intel Core i5 / AMD Ryzen 5 (según modelo)", memoria: "8 GB RAM", almacenamiento: "SSD de 512 GB", pantalla: "23.8\" Full HD", conectividad: "Wi-Fi, Bluetooth, USB, HDMI" } },
    "MT-041": { garantia: 12, colores: ["Grafito", "Gris pálido"], specs: { conectividad: "Bluetooth y receptor Logi Bolt", bateria: "Hasta 70 días, carga USB-C", extra: "Sensor de 8000 DPI, clics silenciosos", peso: "Aprox. 141 g" } },
    "MT-042": { garantia: 12, specs: { pantalla: "24\" IPS Full HD, 100 Hz", conectividad: "HDMI y VGA", extra: "AMD FreeSync, modo lectura" } },
    "MT-043": { garantia: 12, colores: ["Grafito", "Rosa", "Blanco"], specs: { conectividad: "Bluetooth, hasta 3 dispositivos", bateria: "Hasta 24 meses con 2 pilas AAA", compatibilidad: "Windows, macOS, Android, iOS", peso: "Aprox. 423 g" } },

    /* ---------- SMART HOME ---------- */
    "MT-044": { garantia: 12, colores: ["Antracita", "Blanco glaciar"], specs: { conectividad: "Wi-Fi y Bluetooth", extra: "Asistente de voz Alexa, sensor de temperatura", compatibilidad: "Dispositivos compatibles con Alexa" } },
    "MT-045": { garantia: 24, specs: { pantalla: "Video 1080p Full HD", conectividad: "Wi-Fi 2.4 GHz", extra: "Giro 360°, visión nocturna, detección de movimiento", almacenamiento: "MicroSD hasta 512 GB" } },
    "MT-046": { garantia: 24, specs: { potencia: "8.7 W (equivale a 60 W)", conectividad: "Wi-Fi 2.4 GHz", extra: "16 millones de colores, casquillo E27", compatibilidad: "Alexa y Google Assistant" } },
    "MT-047": { garantia: 24, specs: { potencia: "Hasta 10 A", conectividad: "Wi-Fi 2.4 GHz", extra: "Horarios, temporizador y modo ausente", compatibilidad: "Alexa y Google Assistant" } },

    /* ---------- ELECTRODOMÉSTICOS ---------- */
    "MT-048": { garantia: 12, specs: { pantalla: "55\" 4K UHD (3840 x 2160), HDR", procesador: "Crystal Processor 4K", conectividad: "Wi-Fi, Bluetooth, 3 HDMI, 2 USB", extra: "Smart TV con Tizen" } },
    "MT-049": { garantia: 12, specs: { pantalla: "43\" Full HD", conectividad: "Wi-Fi, Bluetooth, HDMI, USB", extra: "Google TV con Chromecast integrado y control por voz" } },
    "MT-050": { garantia: 24, specs: { capacidad: "4.1 L", potencia: "1400 W", extra: "Tecnología Rapid Air, control de temperatura hasta 200 °C" } },
    "MT-051": { garantia: 12, specs: { potencia: "600 W", capacidad: "Vaso de vidrio de 1.25 L", extra: "Varias velocidades y función pulso" } },
    "MT-052": { garantia: 12, specs: { potencia: "Succión de 4000 Pa", conectividad: "Wi-Fi, app Xiaomi Home", bateria: "Hasta 110 min", extra: "Aspira y trapea, sensor de caídas" } },
    "MT-053": { garantia: 12, specs: { capacidad: "20 L", potencia: "700 W", extra: "Menú de cocción automática y descongelado" } }
};
