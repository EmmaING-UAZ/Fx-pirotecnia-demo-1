# Historial de Conversación y Desarrollo — FX Pirotecnia (`produccion/fx-pirotecnia`)

Resumen cronológico de decisiones, implementaciones, despliegues y pendientes acordados durante el desarrollo del sitio de producción de **FX Pirotecnia** (`fxpirotecnia.online`).

---

## 1. Arranque de Producción y Mejoras de UI/UX
- Se separó la versión de producción en `produccion/fx-pirotecnia` (`index.html`, `tienda.html`, `style.css`, `app.js`, `img/`) manteniendo intactas las plantillas originales (`Plantilla 1`, `Plasntilla 2`, `Plantilla 3`) y las demos (`demos/fx-pirotecnia/demo-1`, `demo-2`).
- **Header y menú móvil:** se resolvió el empalme entre logo y botón de tienda en móvil, se añadió el ícono de menú con círculo de puntos y animación de fuego artificial al abrirse, y se integraron redes sociales en header y footer.
- **Colaboradores:** se ajustó la mención discreta debajo del título (`La Pólvora`, `F.A.M.A.`, `Pirotecnia Romel` y `Hermanos Villedas`) reduciendo el tamaño de los logos en escritorio y móvil para no restar protagonismo a la marca principal.
- **Investigación de juguetería:** se tomó como estándar recomendable un mínimo de **15 a 20 artículos de juguetería comercial** (≈ **30+ productos totales**) para lanzar una tienda sólida sin abrumar al cliente.

## 2. Conversión de Fotos Reales del Cliente y Precios de Referencia
- Se convirtieron **8 fotografías `.jpeg`** enviadas por el cliente a `.webp` (`338×600 px`, `22–46 KB`) respetando orientación vertical (`object-fit: contain`):
  - `crisantemo-3-pulgadas.webp`, `crisantemo-3-fibra-vidrio.webp`, `crisantemo-4-pulgadas.webp`, `crisantemo-4-ecologica.webp`, `crisantemo-8-pulgadas.webp`, `cohete-bomba-luz.webp`, `coheton-trueno-silbato.webp`, `coheton-trueno-especial.webp`.
- Se agregó selector **Docena (12)** / **Gruesa (144)** en los 4 cohetones con precios de referencia investigados del mercado (`priceRef: true`), actualizando dinámicamente tarjeta, carrito y mensaje de WhatsApp.

## 3. Git, Cloudflare Pages y Dominio (Porkbun)
- Se creó y publicó la rama **`produccion`** en `https://github.com/EmmaING-UAZ/Fx-pirotecnia-demo-1.git` (manteniendo `main` intacto con Demo 1).
- Se estableció como regla permanente sincronizar, hacer `commit` y `push` a `origin/produccion` después de cada actualización.
- Se configuró **Cloudflare Pages** conectado a la rama `produccion` y enlazado al dominio **`fxpirotecnia.online`** desde **Porkbun** mediante Nameservers de Cloudflare.

## 4. Feedback del Cliente (Audios) y Bloque A Implementado
A partir de los 4 audios del cliente y el escudo bordado de Hermanos Villedas:
- **Logo Hermanos Villedas:** se convirtió la imagen bordada en `img/logo-hermanos-villedas.webp` (`94×96 px`, `12.1 KB`, fondo transparente) reemplazando el texto anterior.
- **Apartado `#paquetes` (Paquetes Sociales):** se crearon 3 niveles con detalles técnicos (qué incluye, duración aproximada, espacio libre mínimo, público ideal y guía rápida de contratación) + precarga automática al cotizador `#cotizar`:
  1. *Paquete Esencial (Bajo Impacto)* — Baterías, bombas y candelas (15–25 m).
  2. *Paquete Evento Intermedio* — Castillo o portada personalizada + bombas 3"–4" y baterías (30–45 m).
  3. *Paquete Gran Espectáculo* — Castillo + piromusical sincronizado + bombas 3"–8" (50+ m).
- **Tienda en línea (`34` productos):**
  - Se agregó la categoría **`Candelas`** (3 referencias base) y 5 referencias clásicas en **`Juguetería Comercial`**.
  - Se añadió el banner y botón **"Contáctanos y conseguimos lo que buscas →"** en `#catalogo` y en búsqueda sin resultados (`#catalog-empty`), enviando por WhatsApp lo que el cliente escribió.
- **WhatsApp profesional:** se eliminó toda mención personal ("Ángel") en textos públicos y mensajes de WhatsApp para dirigir todo únicamente a **FX Pirotecnia**, añadiendo además nota de operación sin tienda física y campo opcional `Zona / ciudad`.
- **Crédito de desarrollo en footer:** se convirtió `logo epic.png` a `img/logo-epic-sistems.webp` (`64×64 px`, `3.0 KB`) y se añadió **"Desarrollada por EPIC SISTEMS"** enlazado a `https://epicsistems.com/` en `index.html` y `tienda.html`.

## 5. Pendientes por Confirmar con el Cliente (Bloque B)
1. **Medios reales:** foto o video corto para Hero (`hero-placeholder.svg`), foto de Historia (`historia-placeholder.svg`), fotos de eventos realizados para las tarjetas de `#paquetes`, y fotos faltantes de tienda (`Arañitas de cracker`, `Mini coronitas`, `Bomba 6"`, `Candelas` y 5 clásicos de juguetería).
2. **Precios definitivos:** confirmar/corregir los 8 artículos con `priceRef: true` y asignar precios a los artículos en `"Precio por confirmar"` (`pricePiece: 0`).
3. **Redes y logística final:** enlaces reales de TikTok/Facebook (y colaboradores si aplica) y confirmación final de zonas/modalidades de entrega o envío.

## 6. Prompt Exportado para Próximas Demos
Se generó un prompt reutilizable para replicar el flujo inicial (solo `demo-1` y `demo-2` desde `Plantilla 1` y `Plasntilla 2`, adaptación 60-30-10 desde tarjeta de presentación, limpieza de 10 imágenes del PDF sin precios a `.webp`, y `push` a rama `master`).
