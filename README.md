# FX Pirotecnia — Sitio de Producción

Sitio web y tienda en línea en producción para **FX Pirotecnia** (`produccion/fx-pirotecnia`).

## Funcionalidades actuales

- **Paquetes Sociales (`index.html#paquetes`):** 3 niveles detallados (*Esencial Bajo Impacto*, *Evento Intermedio con Castillo/Portada* y *Gran Espectáculo con Piromusical*) con duración aproximada, espacio libre requerido, público recomendado, guía de contratación y botón que precarga el cotizador `#cotizar`.
- **Tienda en línea (`tienda.html`, 36 productos):**
  - `Juguetería Comercial` (16), `Trueno` (3), `Crisantemos` (5), `Baterías` (2), `Candelas` (4) y `Profesional 3"–8"` (6).
  - Selector `Docena (12)` / `Gruesa (144)` en cohetones con precios confirmados.
  - Banner y botón directo **"Contáctanos y conseguimos lo que buscas →"** para artículos no listados o conocidos con otro nombre (precarga lo buscado al WhatsApp).
- **Carrito dedicado y Envíos nacionales (`carrito.html`):**
  - El carrito lateral en `index.html` y `tienda.html` mantiene opciones **`Punto a convenir`** y **`Envíos nacionales`** (al elegir *Envíos nacionales*, el botón dirige a `carrito.html` para no saturar el cajón).
  - `carrito.html` incluye el formulario completo de envío (*nombre, teléfono, correo electrónico, dirección, código postal, estado y referencias*) validado y formateado al WhatsApp de FX Pirotecnia sin mencionar paqueterías.
- **WhatsApp profesional directo a FX Pirotecnia (`55 7924 3593`):**
  - Sin mencionar nombres personales; operación sin tienda física.
- **Colaboradores:** `La Pólvora`, `F.A.M.A.`, `Pirotecnia Romel` y `Hermanos Villedas` (`img/logo-hermanos-villedas.webp`).

## Pendientes por confirmar con el cliente (Bloque B)

1. **Fotos faltantes en tienda (`img/imagen-temporal.svg`):** 5 clásicos de juguetería comercial (`Luces de bengala`, `Ollitas de luz`, `Cohete silbador`, `Huevo de dragón`, `Mariposas`); las `Candelas` usan foto de referencia visual (`Imagen de referencia`).
2. **Precios por confirmar (`app.js`):** validar `Crisantemos 4" (Presentación Ecológica / Mix)` (`$250` ref.) y asignar precio real a los artículos marcados como `"Precio por confirmar"` (`pricePiece: 0`).
3. **Redes y logística final:** URL de TikTok (Facebook ya conectado), enlaces opcionales de colaboradores en `app.js` y confirmación final de zonas de entrega.
