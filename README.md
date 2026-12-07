# TechNova — Tienda online de accesorios tecnológicos

Proyecto académico de la asignatura **Programación Web II (INF-122)** (Gestión II/2026). TechNova es una tienda web estática y adaptable (*mobile-first*) orientada a la venta de accesorios tecnológicos de uso cotidiano, con catálogo interactivo, carrito persistente en `localStorage`, favoritos, cuentas de usuario simuladas y proceso de pedido simulado sin cobros reales.

## Funcionalidades principales

- **Inicio (`index.html`)**: banner principal (*hero*), categorías destacadas, ofertas de la semana, productos más vendidos y sección de beneficios.
- **Catálogo (`catalogo.html`)**: 13 productos distribuidos en 7 categorías, con búsqueda por nombre, filtro por categoría, rango de precio y ordenamiento.
- **Detalle del producto (`producto.html`)**: galería de imágenes interactiva, precio actual y anterior, valoración con estrellas, disponibilidad de stock, tabla de especificaciones y productos relacionados.
- **Carrito (`carrito.html`)**: agregar y quitar productos, modificar cantidades respetando el stock, cálculo de subtotal, descuento y envío gratis desde Bs 300, guardado en `localStorage`.
- **Pedido simulado (`checkout.html`)**: formulario de datos de envío con validaciones, selección de método de pago ficticio y generación de código de pedido simulado.
- **Favoritos (`favoritos.html`)**: lista de productos guardados en `localStorage` con opción para eliminarlos o pasarlos al carrito.
- **Cuenta (`cuenta.html`)**: formularios de inicio de sesión y registro simulados con validación de campos (sin almacenamiento de contraseñas reales).
- **Contacto (`contacto.html`)**: formulario de consultas validado, información de atención y preguntas frecuentes en acordeón.
- **Apariencia**: selector de modo claro y oscuro persistente en `localStorage`.

## Estructura del proyecto

```text
technova/
├── index.html          # Portada principal
├── catalogo.html       # Catálogo con filtros y búsqueda
├── producto.html       # Detalle y galería de producto
├── carrito.html        # Carrito de compras
├── checkout.html       # Finalización de pedido simulado
├── cuenta.html         # Inicio de sesión y registro simulados
├── favoritos.html      # Productos favoritos
├── contacto.html       # Formulario de contacto y preguntas frecuentes
├── css/
│   ├── estilos.css     # Variables de color, tipografía, header, footer y botones
│   ├── componentes.css # Tarjetas, formularios, filtros y resúmenes
│   └── paginas.css     # Estilos específicos por página y reglas responsive
├── js/
│   ├── datos.js        # Categorías y productos del catálogo
│   ├── comun.js        # Carrito, favoritos, tema, formato de moneda y utilidades
│   ├── inicio.js       # Lógica de la portada
│   ├── catalogo.js     # Búsqueda, filtros y ordenamiento
│   ├── producto.js     # Galería y detalle del producto
│   ├── carrito.js      # Gestión de artículos en el carrito
│   ├── checkout.js     # Validación y confirmación de pedido simulado
│   ├── cuenta.js       # Simulación de registro e inicio de sesión
│   ├── favoritos.js    # Gestión de favoritos
│   └── contacto.js     # Validación del formulario de contacto
└── img/                # Imágenes optimizadas en formato WebP, logo y favicon SVG
```

## Tecnologías y herramientas

- **HTML5** semántico.
- **CSS3** con variables personalizadas, **Flexbox** y **CSS Grid**.
- **JavaScript (ES6+)** modular por página y persistencia con `localStorage`.
- **Google Fonts** (`Poppins` e `Inter`), **Font Awesome 6** y **SweetAlert2**.
- **Imágenes WebP** optimizadas para carga ligera.

## Cómo ejecutarlo en local

Puedes abrir `index.html` directamente o levantar un servidor local desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Luego abre `http://127.0.0.1:8000` en tu navegador.

## Notas académicas y créditos

- Los inicios de sesión, registros, envíos de formulario y pedidos son **simulados en el navegador** con fines educativos; no se procesan pagos reales ni se almacenan contraseñas.
- Imágenes de productos obtenidas de [Wikimedia Commons](https://commons.wikimedia.org/) y convertidas a WebP para fines académicos.
