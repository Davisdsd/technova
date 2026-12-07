/* =========================================================
   DATOS DEL CATÁLOGO - TechNova
   Aquí se centraliza la información de las categorías y de
   los productos. Al tener los datos en un solo archivo, las
   páginas de inicio, catálogo, detalle y favoritos pueden
   reutilizarlos sin duplicar código.
   ========================================================= */

// Categorías disponibles en la tienda.
const CATEGORIAS = [
  { id: "audio", nombre: "Audio", icono: "fa-headphones", descripcion: "Sonido para cada momento" },
  { id: "cargadores", nombre: "Cargadores", icono: "fa-bolt", descripcion: "Energía rápida y segura" },
  { id: "fundas", nombre: "Fundas", icono: "fa-mobile-screen-button", descripcion: "Protección con estilo" },
  { id: "teclados", nombre: "Teclados", icono: "fa-keyboard", descripcion: "Escritura precisa" },
  { id: "mouse", nombre: "Mouse", icono: "fa-computer-mouse", descripcion: "Control total" },
  { id: "accesorios", nombre: "Accesorios", icono: "fa-plug", descripcion: "Complementos útiles" },
  { id: "wearables", nombre: "Wearables", icono: "fa-stopwatch", descripcion: "Tecnología en tu muñeca" }
];

// Lista de productos. Los precios están expresados en bolivianos (Bs).
// El campo "galeria" se utiliza en la página de detalle del producto.
const PRODUCTOS = [
  {
    id: 1,
    nombre: "Audífonos Bluetooth Pro",
    categoria: "audio",
    precio: 349,
    precioAnterior: 429,
    imagen: "img/audifonos-pro.webp",
    galeria: ["img/audifonos-pro.webp", "img/audifonos-pro-2.webp", "img/audifonos-pro-3.webp"],
    rating: 4.8,
    stock: 12,
    etiqueta: "Oferta",
    destacado: true,
    descripcion:
      "Audífonos inalámbricos con cancelación pasiva de ruido, almohadillas acolchadas y hasta 30 horas de reproducción. Ideales para estudiar, trabajar o disfrutar de tu música favorita.",
    especificaciones: [
      { etiqueta: "Conexión", valor: "Bluetooth 5.3" },
      { etiqueta: "Autonomía", valor: "Hasta 30 horas" },
      { etiqueta: "Carga", valor: "USB-C" },
      { etiqueta: "Peso", valor: "245 g" }
    ]
  },
  {
    id: 2,
    nombre: "Audífonos Inalámbricos Lite",
    categoria: "audio",
    precio: 229,
    imagen: "img/audifonos-lite.webp",
    galeria: ["img/audifonos-lite.webp", "img/audifonos-lite-2.webp", "img/audifonos-lite-3.webp"],
    rating: 4.5,
    stock: 18,
    etiqueta: "Nuevo",
    destacado: false,
    descripcion:
      "Modelo liviano y cómodo para el uso diario. Su micrófono integrado permite realizar llamadas con claridad y su diseño plegable facilita guardarlos en cualquier mochila.",
    especificaciones: [
      { etiqueta: "Conexión", valor: "Bluetooth 5.0" },
      { etiqueta: "Autonomía", valor: "Hasta 18 horas" },
      { etiqueta: "Micrófono", valor: "Integrado" },
      { etiqueta: "Peso", valor: "180 g" }
    ]
  },
  {
    id: 3,
    nombre: "Parlante Bluetooth Boom",
    categoria: "audio",
    precio: 399,
    imagen: "img/parlante-boom.webp",
    galeria: ["img/parlante-boom.webp", "img/parlante-boom-2.webp", "img/parlante-boom-3.webp"],
    rating: 4.7,
    stock: 9,
    etiqueta: "Popular",
    destacado: true,
    descripcion:
      "Parlante portátil resistente a salpicaduras, con sonido envolvente y batería de larga duración. Perfecto para reuniones, viajes y actividades al aire libre.",
    especificaciones: [
      { etiqueta: "Potencia", valor: "20 W" },
      { etiqueta: "Resistencia", valor: "IPX7" },
      { etiqueta: "Autonomía", valor: "Hasta 15 horas" },
      { etiqueta: "Conexión", valor: "Bluetooth 5.2" }
    ]
  },
  {
    id: 4,
    nombre: "Cargador GaN 65W",
    categoria: "cargadores",
    precio: 189,
    precioAnterior: 229,
    imagen: "img/cargador-gan.webp",
    galeria: ["img/cargador-gan.webp", "img/cargador-gan-2.webp", "img/cargador-gan-3.webp"],
    rating: 4.9,
    stock: 25,
    etiqueta: "Oferta",
    destacado: true,
    descripcion:
      "Cargador compacto con tecnología GaN que entrega hasta 65 W. Puede cargar una laptop, un celular y unos audífonos al mismo tiempo gracias a sus puertos USB-C y USB-A.",
    especificaciones: [
      { etiqueta: "Potencia", valor: "65 W" },
      { etiqueta: "Puertos", valor: "2 USB-C + 1 USB-A" },
      { etiqueta: "Tecnología", valor: "GaN" },
      { etiqueta: "Protección", valor: "Sobrecarga y temperatura" }
    ]
  },
  {
    id: 5,
    nombre: "Power Bank 20.000 mAh",
    categoria: "cargadores",
    precio: 259,
    imagen: "img/powerbank.webp",
    galeria: ["img/powerbank.webp", "img/powerbank-2.webp", "img/powerbank-3.webp"],
    rating: 4.6,
    stock: 15,
    etiqueta: "Popular",
    destacado: true,
    descripcion:
      "Batería externa de gran capacidad para recargar tus dispositivos varias veces. Incluye carga rápida y varios puertos para compartir energía con tus compañeros.",
    especificaciones: [
      { etiqueta: "Capacidad", valor: "20.000 mAh" },
      { etiqueta: "Salidas", valor: "2 USB-A + 1 USB-C" },
      { etiqueta: "Carga rápida", valor: "18 W" },
      { etiqueta: "Indicador", valor: "LED de batería" }
    ]
  },
  {
    id: 6,
    nombre: "Funda Antigolpes",
    categoria: "fundas",
    precio: 79,
    imagen: "img/funda-negra.webp",
    galeria: ["img/funda-negra.webp", "img/funda-negra-2.webp", "img/funda-negra-3.webp"],
    rating: 4.4,
    stock: 40,
    etiqueta: "Nuevo",
    destacado: false,
    descripcion:
      "Funda de silicona reforzada con bordes elevados que protegen la pantalla y la cámara. Su acabado mate evita huellas y mantiene un agarre cómodo.",
    especificaciones: [
      { etiqueta: "Material", valor: "Silicona TPU" },
      { etiqueta: "Protección", valor: "Bordes elevados" },
      { etiqueta: "Acabado", valor: "Mate antihuellas" },
      { etiqueta: "Compatibilidad", valor: "Modelos seleccionados" }
    ]
  },
  {
    id: 7,
    nombre: "Teclado Mecánico RGB",
    categoria: "teclados",
    precio: 449,
    precioAnterior: 499,
    imagen: "img/teclado-mecanico.webp",
    galeria: ["img/teclado-mecanico.webp", "img/teclado-mecanico-2.webp", "img/teclado-mecanico-3.webp"],
    rating: 4.8,
    stock: 8,
    etiqueta: "Oferta",
    destacado: true,
    descripcion:
      "Teclado mecánico con iluminación RGB, teclas silenciosas y estructura resistente. Ideal para programar, estudiar o jugar durante largas jornadas.",
    especificaciones: [
      { etiqueta: "Switches", valor: "Mecánicos táctiles" },
      { etiqueta: "Iluminación", valor: "RGB" },
      { etiqueta: "Conexión", valor: "USB-C" },
      { etiqueta: "Distribución", valor: "Español latinoamericano" }
    ]
  },
  {
    id: 8,
    nombre: "Mouse Gamer Inalámbrico",
    categoria: "mouse",
    precio: 319,
    imagen: "img/mouse-gamer.webp",
    galeria: ["img/mouse-gamer.webp", "img/mouse-gamer-2.webp", "img/mouse-gamer-3.webp"],
    rating: 4.7,
    stock: 14,
    etiqueta: "Popular",
    destacado: true,
    descripcion:
      "Mouse ergonómico con sensor de alta precisión, botones programables y batería recargable. Su diseño liviano mejora el control en tareas de diseño y juego.",
    especificaciones: [
      { etiqueta: "Sensor", valor: "Hasta 12.000 DPI" },
      { etiqueta: "Conexión", valor: "Inalámbrica 2.4 GHz" },
      { etiqueta: "Batería", valor: "Recargable USB-C" },
      { etiqueta: "Botones", valor: "6 programables" }
    ]
  },
  {
    id: 9,
    nombre: "Hub USB-C 7 en 1",
    categoria: "accesorios",
    precio: 219,
    imagen: "img/hub-usb.webp",
    galeria: ["img/hub-usb.webp", "img/hub-usb-2.webp", "img/hub-usb-3.webp"],
    rating: 4.5,
    stock: 20,
    etiqueta: "Nuevo",
    destacado: false,
    descripcion:
      "Amplía los puertos de tu laptop con HDMI, USB 3.0, lector de tarjetas y carga USB-C. Se conecta sin instalación y es compatible con Windows, macOS y Linux.",
    especificaciones: [
      { etiqueta: "Puertos", valor: "HDMI + 3 USB + SD + microSD + USB-C" },
      { etiqueta: "Resolución", valor: "4K a 30 Hz" },
      { etiqueta: "Conexión", valor: "USB-C" },
      { etiqueta: "Compatibilidad", valor: "Windows, macOS y Linux" }
    ]
  },
  {
    id: 10,
    nombre: "Soporte para Laptop",
    categoria: "accesorios",
    precio: 159,
    imagen: "img/soporte-laptop.webp",
    galeria: ["img/soporte-laptop.webp", "img/soporte-laptop-2.webp", "img/soporte-laptop-3.webp"],
    rating: 4.6,
    stock: 22,
    etiqueta: "Nuevo",
    destacado: false,
    descripcion:
      "Soporte plegable de aluminio con altura regulable que mejora la postura y la ventilación de la laptop. Se guarda fácilmente y es ideal para estudiar o trabajar.",
    especificaciones: [
      { etiqueta: "Material", valor: "Aluminio" },
      { etiqueta: "Altura", valor: "Regulable" },
      { etiqueta: "Plegable", valor: "Sí" },
      { etiqueta: "Compatibilidad", valor: "Laptops de 11 a 17 pulgadas" }
    ]
  },
  {
    id: 11,
    nombre: "Cable USB-C Trenzado",
    categoria: "accesorios",
    precio: 59,
    imagen: "img/cable-usbc.webp",
    galeria: ["img/cable-usbc.webp", "img/cable-usbc-2.webp", "img/cable-usbc-3.webp"],
    rating: 4.3,
    stock: 50,
    etiqueta: "Popular",
    destacado: false,
    descripcion:
      "Cable de carga y transferencia de datos con recubrimiento trenzado que resiste el uso diario. Soporta carga rápida y sincronización a alta velocidad.",
    especificaciones: [
      { etiqueta: "Longitud", valor: "1,5 m" },
      { etiqueta: "Conectores", valor: "USB-C a USB-C" },
      { etiqueta: "Carga", valor: "Hasta 60 W" },
      { etiqueta: "Material", valor: "Nylon trenzado" }
    ]
  },
  {
    id: 12,
    nombre: "Webcam Full HD",
    categoria: "accesorios",
    precio: 289,
    imagen: "img/webcam.webp",
    galeria: ["img/webcam.webp", "img/webcam-2.webp", "img/webcam-3.webp"],
    rating: 4.5,
    stock: 11,
    etiqueta: "Nuevo",
    destacado: false,
    descripcion:
      "Cámara web con resolución Full HD y micrófono integrado para clases virtuales, reuniones y transmisiones. Se conecta por USB y funciona sin instalar controladores.",
    especificaciones: [
      { etiqueta: "Resolución", valor: "1920 x 1080" },
      { etiqueta: "Micrófono", valor: "Integrado" },
      { etiqueta: "Conexión", valor: "USB-A" },
      { etiqueta: "Enfoque", valor: "Automático" }
    ]
  },
  {
    id: 13,
    nombre: "Smartwatch Fit",
    categoria: "wearables",
    precio: 499,
    precioAnterior: 599,
    imagen: "img/smartwatch.webp",
    galeria: ["img/smartwatch.webp", "img/smartwatch-2.webp", "img/smartwatch-3.webp"],
    rating: 4.6,
    stock: 7,
    etiqueta: "Oferta",
    destacado: true,
    descripcion:
      "Reloj inteligente con monitor de actividad, notificaciones y resistencia al agua. Te ayuda a mantener hábitos saludables mientras revisas tus mensajes.",
    especificaciones: [
      { etiqueta: "Pantalla", valor: "AMOLED 1.4\"" },
      { etiqueta: "Batería", valor: "Hasta 7 días" },
      { etiqueta: "Resistencia", valor: "5 ATM" },
      { etiqueta: "Compatibilidad", valor: "Android e iOS" }
    ]
  }
];
