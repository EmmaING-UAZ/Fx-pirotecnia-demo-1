# FX Pirotecnia — Sitio de Producción

Sitio web y tienda en línea en producción para **FX Pirotecnia** (`produccion/fx-pirotecnia`).

## Funcionalidades actuales

- **Paquetes Sociales (`index.html#paquetes`):** 3 niveles detallados (*Esencial Bajo Impacto*, *Evento Intermedio con Castillo/Portada* y *Gran Espectáculo con Piromusical*) con duración aproximada, espacio libre requerido, público recomendado, guía de contratación y botón que precarga el cotizador `#cotizar`.
- **Tienda en línea (`tienda.html`, 34 productos):**
  - `Juguetería Comercial` (15), `Trueno` (3), `Crisantemos` (5), `Baterías` (2), `Candelas` (3 referencias base) y `Profesional 3"–8"` (6).
  - Selector `Docena (12)` / `Gruesa (144)` en cohetones.
  - Banner y botón directo **"Contáctanos y conseguimos lo que buscas →"** para artículos no listados o conocidos con otro nombre (precarga lo buscado al WhatsApp).
- **WhatsApp profesional directo a FX Pirotecnia (`55 7924 3593`):**
  - Sin mencionar nombres personales; incluye modalidad (`Punto a convenir` / `Cotizar envío`), zona/ciudad opcional y aclaración de operación sin tienda física.
- **Colaboradores:** `La Pólvora`, `F.A.M.A.`, `Pirotecnia Romel` y `Hermanos Villedas` (`img/logo-hermanos-villedas.webp`).

## Pendientes por confirmar con el cliente (Bloque B)

1. **Fotos y video reales:**
   - Portada Hero (`hero-placeholder.svg`) y sección Nuestra Historia (`historia-placeholder.svg`).
   - Fotos de eventos realizados para las tarjetas de **Paquetes Sociales**.
   - Fotos faltantes en tienda (`img/imagen-temporal.svg`): `Arañitas de cracker`, `Mini coronitas`, `Crisantemos / Bomba 6"`, `Candelas` (3 referencias) y las 5 referencias clásicas de juguetería comercial (`Luces de bengala`, `Ollitas de luz`, `Cohete silbador`, `Huevo de dragón`, `Mariposas`).
2. **Precios definitivos (`app.js`):**
   - Validar/ajustar los 8 artículos con precio estimado (`priceRef: true`, cohetones docena/gruesa y crisantemos nuevos).
   - Asignar precio real a los artículos marcados como `"Precio por confirmar"` (`pricePiece: 0`).
3. **Redes sociales y logística final:**
   - URLs de TikTok, Facebook (e Instagram/YouTube si aplica) y enlaces opcionales de colaboradores en `app.js`.
   - Confirmar zonas exactas de entrega/envío para pulir las opciones finales del carrito.
