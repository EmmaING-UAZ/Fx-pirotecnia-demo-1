# FX Pirotecnia — Sitio de Producción

Sitio web y tienda en línea en producción para **FX Pirotecnia** (`produccion/fx-pirotecnia`).

## Funcionalidades actuales

- **Paquetes Sociales (`index.html#paquetes`):** 3 niveles detallados (*Esencial Bajo Impacto*, *Evento Intermedio con Castillo/Portada* y *Gran Espectáculo con Piromusical*) con duración aproximada, espacio libre requerido, público recomendado, guía de contratación y botón que precarga el cotizador `#cotizar`.
- **Tienda en línea (`tienda.html`, 34 productos):**
  - `Juguetería Comercial` (16), `Trueno` (3), `Crisantemos` (5), `Baterías` (2), `Candelas` (2) y `Profesional 3"–8"` (6).
  - Selector `Docena (12)` / `Gruesa (144)` en cohetones con precios confirmados.
  - Banner y botón directo **"Contáctanos y conseguimos lo que buscas →"** para artículos no listados o conocidos con otro nombre (precarga lo buscado al WhatsApp).
- **Carrito dedicado y Envíos nacionales (`carrito.html`):**
  - El cajón lateral del carrito en `index.html` y `tienda.html` muestra solo el resumen de artículos, total estimado y el botón **`Proceder con el pedido →`** hacia `carrito.html`.
  - `carrito.html` tiene por defecto **`Envíos nacionales`** (con formulario de *nombre, teléfono, correo, dirección, código postal, estado y referencias*), **`Punto a convenir`** como segunda opción (sin tienda física) y el botón **`Finalizar pedido`**.
- **WhatsApp profesional directo a FX Pirotecnia (`55 7924 3593`):**
  - Sin mencionar nombres personales; operación sin tienda física.
- **Colaboradores:** `La Pólvora`, `F.A.M.A.`, `Pirotecnia Romel` y `Hermanos Villedas` (`img/logo-hermanos-villedas.webp`).

## Pendientes por confirmar con el cliente (Bloque B)

1. **Fotos faltantes en tienda (`img/imagen-temporal.svg`):** 5 clásicos de juguetería comercial (`Luces de bengala`, `Ollitas de luz`, `Cohete silbador`, `Huevo de dragón`, `Mariposas`); las `Candelas` usan foto de referencia visual (`Imagen de referencia`).
2. **Precios por confirmar (`app.js`):** validar `Crisantemos 4" (Presentación Ecológica / Mix)` (`$250` ref.) y asignar precio real a los artículos marcados como `"Precio por confirmar"` (`pricePiece: 0`).
3. **Redes y logística final:** URL de TikTok (Facebook ya conectado), enlaces opcionales de colaboradores en `app.js` y confirmación final de zonas de entrega.
