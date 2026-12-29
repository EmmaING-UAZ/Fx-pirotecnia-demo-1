'use strict';

/* ==========================================================================
   1. CONFIGURACIÓN CENTRAL (EDITABLE CUANDO EL CLIENTE ENTREGUE LINKS/FOTOS)
   ========================================================================== */
const STORE = {
  name: 'FX Pirotecnia',
  whatsapp: '525579243593',
  phoneDisplay: '55 7924 3593',
  currency: 'MXN',
  socials: {
    tiktok: 'https://www.tiktok.com/@angel.efx',
    facebook: 'https://www.facebook.com/share/1JHCozwbxh/?mibextid=wwXIfr',
    youtube: 'https://youtube.com/@fx_pirotecnia?si=AsshJ5yBeE201sKU'
  }
};

/* Mención discreta debajo de FX Pirotecnia — agrega `url` para hacer clicable cada marca */
const COLLABORATORS = [
  { slug: 'la-polvora', name: 'La Pólvora', logo: './img/logo-la-polvora.webp', w: 75, h: 19, url: '' },
  { slug: 'fama', name: 'F.A.M.A.', logo: './img/logo-fama.webp', w: 37, h: 22, url: '' },
  { slug: 'romel', name: 'Pirotecnia Romel', logo: './img/logo-romel.webp', w: 40, h: 22, url: '' },
  { slug: 'hermanos-villedas', name: 'Hermanos Villedas', logo: './img/logo-hermanos-villedas.webp', w: 25, h: 25, url: '' },
  { slug: 'las-estrellas', name: 'Pirotecnia Las Estrellas', logo: './img/logo-las-estrellas.webp', w: 40, h: 28, url: '' }
];

/* ==========================================================================
   2. CATÁLOGO DE PRODUCTOS
   - priceRef: true marca precios de referencia estimados pendientes de confirmar
   - pricePack / packLabel habilita selector de presentación (ej. Docena / Gruesa)
   ========================================================================== */
const PRODUCTS = [
  {
    id: 'fx-abanico-acuarela-25',
    name: 'Abanico acuarela 25 disparos',
    category: 'Baterías',
    badge: '25 Tiros · Acuarela',
    shots: '25 disparos',
    pricePiece: 680,
    unitLabel: 'Por pieza',
    image: './img/abanico-acuarela-25.webp?v=1',
    alt: 'Abanico acuarela 25 disparos FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-abanico-25-tiros',
    name: 'Abanico de 25 tiros',
    category: 'Baterías',
    badge: '25 Tiros · Secuencial',
    shots: '25 tiros en abanico',
    pricePiece: 680,
    unitLabel: 'Por pieza',
    image: './img/prod-53-abanico-25-tiros.webp?v=5',
    alt: 'Abanico de 25 tiros secuencial FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-abejas-enciso',
    name: 'Abejas Enciso',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Titanio',
    shots: 'Bolsa con 100 pzas',
    pricePiece: 180,
    unitLabel: 'Bolsa (100 pzas)',
    image: './img/prod-02-abejas-enciso.webp?v=2',
    alt: 'Abejas Enciso bolsa de 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-abejas-sencillas',
    name: 'Abejas sencillas',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Vuelo',
    shots: 'Bolsa con 100 pzas',
    pricePiece: 150,
    unitLabel: 'Bolsa (100 pzas)',
    image: './img/prod-01-abejas-sencillas.webp?v=2',
    alt: 'Abejas sencillas bolsa de 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: true
  },
  {
    id: 'fx-abejorros-mini',
    name: 'Abejorros mini',
    category: 'Juguetería Comercial',
    badge: '3 Tiempos',
    shots: '12 pzas · 3 tiempos',
    pricePiece: 140,
    unitLabel: 'Paquete (12 pzas)',
    image: './img/prod-03-abejorros-mini.webp?v=3',
    alt: 'Abejorros mini 12 piezas y 3 tiempos FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-aranitas-cracker',
    name: 'Arañita cracker',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Cracker',
    shots: 'Cracker de piso',
    pricePiece: 85,
    unitLabel: 'c/u',
    image: './img/aranita-cracker.webp?v=2',
    alt: 'Arañita cracker pirotecnia comercial',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bateria-19',
    name: 'Batería 19 tiros (Good Night)',
    category: 'Baterías',
    badge: '19 Tiros',
    shots: '19 Tiros',
    pricePiece: 1450,
    unitLabel: 'Por pieza',
    image: './img/bateria-19-tiros.webp?v=3',
    alt: 'Batería Good Night de 19 tiros',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bateria-25-speed-fire',
    name: 'Batería 25 tiros (Speed Fire)',
    category: 'Baterías',
    badge: '25 Tiros · Speed Fire',
    shots: '25 disparos',
    pricePiece: 0,
    unitLabel: 'Precio pendiente',
    image: './img/bateria-25-speed-fire.webp?v=1',
    alt: 'Batería 25 tiros Speed Fire FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bateria-36',
    name: 'Batería 36 tiros (Aurora Boreal)',
    category: 'Baterías',
    badge: '36 Tiros',
    shots: '36 Tiros',
    pricePiece: 1750,
    unitLabel: 'Por pieza',
    image: './img/bateria-36-tiros.webp?v=3',
    alt: 'Batería Aurora Boreal de 36 tiros',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-baterias-luz-color-25',
    name: 'Baterías de luz y color 25 tiros con mina',
    category: 'Baterías',
    badge: '25 Tiros + Mina',
    shots: 'Luz, color y mina',
    pricePiece: 1400,
    unitLabel: 'Por pieza',
    image: './img/prod-55-baterias-luz-color-25.webp?v=5',
    alt: 'Baterías de luz y color 25 tiros con mina FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-blanco',
    name: 'Blanco',
    category: 'Trueno',
    badge: 'Trueno',
    shots: '20 rollos de 35 pzas',
    pricePiece: 150,
    unitLabel: '20 rollos (35 pzas c/u)',
    image: './img/prod-38-blanco.webp?v=6',
    alt: 'Blanco 20 rollos de 35 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bola-humo-colores',
    name: 'Bola de humo de colores',
    category: 'Juguetería Comercial',
    badge: 'Humo · Color',
    shots: '100 piezas',
    pricePiece: 170,
    unitLabel: 'Paquete (100 pzas)',
    image: './img/prod-33-bola-humo-colores.webp?v=6',
    alt: 'Bola de humo de colores 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bomba-4-pulgadas',
    name: 'Bomba 4 pulgadas',
    category: 'Profesional 3"–8"',
    badge: 'Calibre 4" · Profesional',
    shots: 'Bomba profesional 4"',
    pricePiece: 250,
    unitLabel: 'Por pieza',
    image: './img/prod-58-crisantemo-4-pulgadas.webp?v=4',
    alt: 'Bomba 4 pulgadas profesional FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemo-3-trueno',
    name: 'Bombas de trueno de 3"',
    category: 'Trueno',
    badge: 'Trueno · Calibre 3"',
    shots: 'Calibre 3" · Con 3 piezas',
    pricePiece: 0,
    unitLabel: 'Precio pendiente',
    image: './img/bombas-trueno-3.webp?v=1',
    alt: 'Bombas de trueno de 3 pulgadas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemo-4-trueno',
    name: 'Bombas de trueno de 4"',
    category: 'Trueno',
    badge: 'Trueno · Calibre 4"',
    shots: 'Calibre 4" · Con 3 piezas',
    pricePiece: 0,
    unitLabel: 'Precio pendiente',
    image: './img/bombas-trueno-4.webp?v=1',
    alt: 'Bombas de trueno de 4 pulgadas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-buscapie-luz',
    name: 'Buscapié con luz',
    category: 'Juguetería Comercial',
    badge: 'Clásico · Luz',
    shots: '20 rollos de 40 pzas',
    pricePiece: 170,
    unitLabel: '20 rollos (40 pzas c/u)',
    image: './img/prod-12-buscapie-luz.webp?v=4',
    alt: 'Buscapié con luz 20 rollos de 40 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-candela-multiefecto',
    name: 'Candela profesional multi efecto',
    category: 'Candelas',
    badge: 'Imagen de referencia',
    shots: 'Silbato, cometa, mina, cracker',
    pricePiece: 450,
    unitLabel: 'Por pieza',
    image: './img/candela-romana-8-tiros.webp?v=3',
    alt: 'Candela profesional multi efecto — Imagen de referencia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-candela-8',
    name: 'Candelas romanas 8 tiros',
    category: 'Candelas',
    badge: 'Imagen de referencia',
    shots: '8 tubos con mecha rápida',
    pricePiece: 300,
    unitLabel: 'c/u',
    image: './img/candela-romana-8-tiros.webp?v=3',
    alt: 'Candelas romanas 8 tiros — Imagen de referencia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-canon-bebe',
    name: 'Cañón bebé',
    category: 'Trueno',
    badge: 'Trueno',
    shots: '10 bolsas',
    pricePiece: 180,
    unitLabel: 'Paquete (10 bolsas)',
    image: './img/prod-34-canon-bebe.webp?v=6',
    alt: 'Cañón bebé con 10 bolsas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-canon-mediano',
    name: 'Cañón mediano',
    category: 'Trueno',
    badge: 'Trueno',
    shots: '500 piezas',
    pricePiece: 150,
    unitLabel: 'Bolsa (500 pzas)',
    image: './img/prod-35-canon-mediano.webp?v=6',
    alt: 'Cañón mediano con 500 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-catarina-tortugas',
    name: 'Catarina y tortugas',
    category: 'Juguetería Comercial',
    badge: 'Infantil · Piso',
    shots: '4 piezas',
    pricePiece: 120,
    unitLabel: 'Paquete (4 pzas)',
    image: './img/prod-15-catarina-tortugas.webp?v=4',
    alt: 'Catarina y tortugas con 4 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bateria-mini-cake-19',
    name: 'Celebration Year 19 (Año de celebración)',
    category: 'Baterías',
    badge: '19 Tiros · Celebration Year',
    shots: '19 disparos · Año de celebración',
    pricePiece: 1450,
    unitLabel: 'Por pieza',
    image: './img/prod-54-bateria-mini-cake-19.webp?v=5',
    alt: 'Celebration Year 19 disparos Año de celebración FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: true
  },
  {
    id: 'fx-cerillos-estrella',
    name: 'Cerillos estrella',
    category: 'Juguetería Comercial',
    badge: 'Clásico · Luz',
    shots: '10 bolsas',
    pricePiece: 230,
    unitLabel: 'Paquete (10 bolsas)',
    image: './img/prod-17-cerillos-estrella.webp?v=2',
    alt: 'Cerillos estrella con 10 bolsas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: true
  },
  {
    id: 'fx-chisperos-exterior',
    name: 'Chisperos para exterior',
    category: 'Juguetería Comercial',
    badge: 'Pendiente de precio y foto',
    shots: 'Descripción pendiente',
    pricePiece: 0,
    unitLabel: 'Descripción y precio pendiente',
    image: './img/imagen-temporal.svg',
    alt: 'Chisperos para exterior — Pendiente de foto',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-chisperos-interior',
    name: 'Chisperos para interior (lluvia fría)',
    category: 'Juguetería Comercial',
    badge: 'Pendiente de precio y foto',
    shots: 'Descripción pendiente',
    pricePiece: 0,
    unitLabel: 'Descripción y precio pendiente',
    image: './img/imagen-temporal.svg',
    alt: 'Chisperos para interior lluvia fría — Pendiente de foto',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-chispitas-cometin',
    name: 'Chispitas de luz cometín',
    category: 'Juguetería Comercial',
    badge: 'Familiar · Luz',
    shots: '10 bolsas de 100 pzas',
    pricePiece: 120,
    unitLabel: '10 bolsas (100 pzas c/u)',
    image: './img/prod-18-chispitas-cometin.webp?v=4',
    alt: 'Chispitas de luz cometín 10 bolsas de 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-chupacabras',
    name: 'Chupacabras',
    category: 'Trueno',
    badge: 'Trueno',
    shots: '10 piezas',
    pricePiece: 90,
    unitLabel: 'Paquete (10 pzas)',
    image: './img/prod-42-chupacabras.webp?v=5',
    alt: 'Chupacabras con 10 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-coheton-luz',
    name: 'Cohete bomba o de luz',
    category: 'Profesional 3"–8"',
    badge: 'Docena / Gruesa',
    shots: 'Vara larga · Luz',
    pricePiece: 350,
    pieceLabel: 'Docena (12 pzas)',
    toggleLabelA: 'Docena (12)',
    pricePack: 3500,
    packLabel: 'Gruesa (144 pzas)',
    toggleLabelB: 'Gruesa (144)',
    image: './img/cohete-bomba-luz.webp?v=3',
    alt: 'Manojo de cohetes bomba o de luz',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-coheton-silbato',
    name: 'Cohetón de trueno con silbato',
    category: 'Profesional 3"–8"',
    badge: 'Docena / Gruesa',
    shots: 'Silbato + Trueno',
    pricePiece: 320,
    pieceLabel: 'Docena (12 pzas)',
    toggleLabelA: 'Docena (12)',
    pricePack: 2500,
    packLabel: 'Gruesa (144 pzas)',
    toggleLabelB: 'Gruesa (144)',
    image: './img/coheton-trueno-silbato.webp?v=8',
    alt: 'Cohetón de trueno con silbato en vara',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-coheton-especial',
    name: 'Cohetón de trueno especial',
    category: 'Profesional 3"–8"',
    badge: 'Docena / Gruesa',
    shots: 'Trueno reforzado',
    pricePiece: 250,
    pieceLabel: 'Docena (12 pzas)',
    toggleLabelA: 'Docena (12)',
    pricePack: 2100,
    packLabel: 'Gruesa (144 pzas)',
    toggleLabelB: 'Gruesa (144)',
    image: './img/coheton-trueno-especial.webp?v=8',
    alt: 'Cohetón de trueno especial en vara',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-coheton-trueno',
    name: 'Cohetón de trueno tradicional',
    category: 'Profesional 3"–8"',
    badge: 'Docena / Gruesa',
    shots: 'Detonación aérea',
    pricePiece: 200,
    pieceLabel: 'Docena (12 pzas)',
    toggleLabelA: 'Docena (12)',
    pricePack: 1750,
    packLabel: 'Gruesa (144 pzas)',
    toggleLabelB: 'Gruesa (144)',
    image: './img/coheton-de-trueno.webp?v=3',
    alt: 'Cohetón de trueno tradicional',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-cometa',
    name: 'Cometa',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Mayoreo',
    shots: '1,000 piezas',
    pricePiece: 160,
    unitLabel: 'Paquete (1,000 pzas)',
    image: './img/prod-31-cometa.webp?v=6',
    alt: 'Cometa con 1,000 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-cometin-luz-fria',
    name: 'Cometín luz fría o titanium',
    category: 'Juguetería Comercial',
    badge: 'Luz Fría',
    shots: '100 piezas',
    pricePiece: 120,
    unitLabel: 'Bolsa (100 pzas)',
    image: './img/prod-28-cometin-luz-fria.webp?v=6',
    alt: 'Cometín luz fría o titanium 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-cometon',
    name: 'Cometón',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Luz',
    shots: '100 piezas',
    pricePiece: 135,
    unitLabel: 'Bolsa (100 pzas)',
    image: './img/prod-30-cometon.webp?v=6',
    alt: 'Cometón con 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-cracker-bomb-luz',
    name: 'Cracker bomb luz',
    category: 'Juguetería Comercial',
    badge: 'Cracker + Estrobo',
    shots: 'Luz y cracker',
    pricePiece: 190,
    unitLabel: 'Por paquete',
    image: './img/prod-07-cracker-bomb-luz.webp?v=3',
    alt: 'Cracker bomb luz FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bomba-6',
    name: 'Crisantemo 6"',
    category: 'Crisantemos',
    badge: 'Calibre 6"',
    shots: 'Bomba profesional 6 pulgadas',
    pricePiece: 420,
    unitLabel: 'Por pieza',
    image: './img/crisantemo-6-pulgadas.webp?v=3',
    alt: 'Crisantemo profesional de 6 pulgadas',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-bomba-8',
    name: 'Crisantemo 8"',
    category: 'Crisantemos',
    badge: 'Calibre 8"',
    shots: 'Gran formato 8"',
    pricePiece: 550,
    unitLabel: 'Por pieza',
    image: './img/crisantemo-8-pulgadas.webp?v=3',
    alt: 'Bombas crisantemo profesionales de 8 pulgadas',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemo-3-pulgadas',
    name: 'Crisantemo de 3 pulgadas',
    category: 'Crisantemos',
    badge: 'Calibre 3"',
    shots: 'Calibre 3" · Pieza individual',
    pricePiece: 170,
    unitLabel: 'Por pieza',
    image: './img/prod-57-crisantemo-3-pulgadas.webp?v=4',
    alt: 'Crisantemo de 3 pulgadas pieza individual FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemo-4-pulgadas',
    name: 'Crisantemo de 4 pulgadas',
    category: 'Crisantemos',
    badge: 'Calibre 4"',
    shots: 'Calibre 4" · Pieza individual',
    pricePiece: 250,
    unitLabel: 'Por pieza',
    image: './img/prod-58-crisantemo-4-pulgadas.webp?v=4',
    alt: 'Crisantemo de 4 pulgadas pieza individual FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemos-2',
    name: 'Crisantemos 2"',
    category: 'Crisantemos',
    badge: 'Pendiente de foto',
    shots: 'Calibre 2"',
    pricePiece: 50,
    unitLabel: 'Por pieza',
    image: './img/imagen-temporal.svg',
    alt: 'Crisantemos de 2 pulgadas — Imagen pendiente',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-crisantemos-3-fibra',
    name: 'Crisantemos 3" + Mortero Fibra de Vidrio',
    category: 'Crisantemos',
    badge: 'Kit 5 + Fibra 3"',
    shots: '5 crisantemos 3" + tubo mortero',
    pricePiece: 950,
    unitLabel: 'Kit (5 bombas + mortero)',
    image: './img/crisantemo-3-fibra-vidrio.webp?v=3',
    alt: '5 bombas crisantemo de 3 pulgadas con mortero de fibra de vidrio',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-escupidor-cracker-luz',
    name: 'Escupidor de cracker de luz',
    category: 'Juguetería Comercial',
    badge: 'Cracker + Luz',
    shots: '12 piezas',
    pricePiece: 65,
    unitLabel: 'Rollo (12 pzas)',
    image: './img/prod-32-escupidor-cracker-luz.webp?v=6',
    alt: 'Escupidor de cracker de luz 12 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-espanta-suegras',
    name: 'Espanta suegras',
    category: 'Juguetería Comercial',
    badge: 'Comercial',
    shots: '12 piezas',
    pricePiece: 90,
    unitLabel: 'Paquete (12 pzas)',
    image: './img/prod-14-espanta-suegras.webp?v=4',
    alt: 'Espanta suegras con 12 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-florero-multicolor',
    name: 'Florero multicolor / mina',
    category: 'Juguetería Comercial',
    badge: 'Mina · Color',
    shots: 'Multicolor',
    pricePiece: 150,
    unitLabel: 'Por paquete',
    image: './img/prod-25-florero-multicolor.webp?v=6',
    alt: 'Florero multicolor o mina FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-gallina-luz-silbato',
    name: 'Gallina de luz y silbato',
    category: 'Juguetería Comercial',
    badge: 'Luz + Silbato',
    shots: '3 piezas',
    pricePiece: 115,
    unitLabel: 'Paquete (3 pzas)',
    image: './img/prod-05-gallina-luz-silbato.webp?v=3',
    alt: 'Gallina de luz y silbato 3 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-gotitas-colores',
    name: 'Gotitas de colores',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Color',
    shots: '40 piezas',
    pricePiece: 50,
    unitLabel: 'Paquete (40 pzas)',
    image: './img/prod-27-gotitas-colores.webp?v=6',
    alt: 'Gotitas de colores con 40 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-hormiguero',
    name: 'Hormiguero',
    category: 'Juguetería Comercial',
    badge: 'Color + Cracker',
    shots: '72 piezas',
    pricePiece: 180,
    unitLabel: 'Paquete (72 pzas)',
    image: './img/prod-04-hormiguero.webp?v=3',
    alt: 'Hormiguero con 72 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-luciernaga',
    name: 'Luciérnaga',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Luz',
    shots: '100 piezas',
    pricePiece: 95,
    unitLabel: 'Paquete (100 pzas)',
    image: './img/prod-10-luciernaga.webp?v=3',
    alt: 'Luciérnaga con 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-luciernaga-color',
    name: 'Luciérnaga de color',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Color',
    shots: '100 piezas',
    pricePiece: 150,
    unitLabel: 'Paquete (100 pzas)',
    image: './img/prod-11-luciernaga-color.webp?v=2',
    alt: 'Luciérnaga de color 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: true
  },
  {
    id: 'fx-luz-bengala-medio-metro',
    name: 'Luz de bengala de medio metro',
    category: 'Juguetería Comercial',
    badge: 'Bengal · 50 cm',
    shots: '100 piezas',
    pricePiece: 230,
    unitLabel: 'Caja (100 pzas)',
    image: './img/prod-19-luz-bengala-medio-metro.webp?v=4',
    alt: 'Luz de bengala de medio metro con 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-luz-cajita',
    name: 'Luz de cajita',
    category: 'Juguetería Comercial',
    badge: 'Posadas · Luz',
    shots: '50 cajitas',
    pricePiece: 220,
    unitLabel: 'Paquete (50 cajitas)',
    image: './img/prod-20-luz-cajita.webp?v=7',
    alt: 'Luz de cajita con 50 cajitas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-luz-castillo',
    name: 'Luz de castillo',
    category: 'Juguetería Comercial',
    badge: 'Pendiente de foto',
    shots: '144 piezas (6, 10 y 11 cm)',
    defaultOption: '11cm',
    options: [
      { key: '6cm', toggleLabel: '6 cm', price: 0, unitLabel: 'Luz mini · 6 cm (144 pzas)' },
      { key: '10cm', toggleLabel: '10 cm', price: 0, unitLabel: 'Luz de torito · 10 cm (144 pzas)' },
      { key: '11cm', toggleLabel: '11 cm', price: 500, unitLabel: 'Luz de castillo especial · 11 cm (144 pzas)' }
    ],
    pricePiece: 500,
    unitLabel: 'Luz de castillo especial · 11 cm (144 pzas)',
    image: './img/imagen-temporal.svg',
    alt: 'Luz de castillo en 6 cm, 10 cm y 11 cm (144 piezas) — Imagen pendiente',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-maqueta-castillo',
    name: 'Maqueta de Castillo a escala',
    category: 'Maquetas a Escala',
    badge: 'Sin pólvora · Pendiente de precio',
    shots: 'Decorativa funcional con motor',
    pricePiece: 0,
    unitLabel: 'Descripción y precio pendiente',
    image: './img/imagen-temporal.svg',
    alt: 'Maqueta de castillo a escala funcional sin pólvora — Imagen pendiente',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-maqueta-portada',
    name: 'Maqueta de Portada a escala',
    category: 'Maquetas a Escala',
    badge: 'Sin pólvora · Pendiente de precio',
    shots: 'Decorativa funcional con diseño a medida',
    pricePiece: 0,
    unitLabel: 'Descripción y precio pendiente',
    image: './img/imagen-temporal.svg',
    alt: 'Maqueta de portada a escala decorativa — Imagen pendiente',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-maqueta-torito',
    name: 'Maqueta de Torito a escala',
    category: 'Maquetas a Escala',
    badge: 'Sin pólvora · Pendiente de precio',
    shots: 'Decorativa tradicional en miniatura',
    pricePiece: 0,
    unitLabel: 'Descripción y precio pendiente',
    image: './img/imagen-temporal.svg',
    alt: 'Maqueta de torito tradicional a escala — Imagen pendiente',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-mini-candela-3-tiros',
    name: 'Mini candela 3 tiros',
    category: 'Candelas',
    badge: 'Color + Cracker',
    shots: '4 tiros',
    pricePiece: 90,
    unitLabel: 'Paquete (4 tiros)',
    image: './img/prod-48-mini-candela-3-tiros.webp?v=5',
    alt: 'Mini candela 3 tiros con 4 tiros FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-mini-cohetoncito',
    name: 'Mini cohetoncito',
    category: 'Trueno',
    badge: 'Trueno · Vara',
    shots: 'Por docena',
    pricePiece: 160,
    unitLabel: 'Docena (12 pzas)',
    image: './img/prod-39-mini-cohetoncito.webp?v=7',
    alt: 'Mini cohetoncito por docena FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-mini-coronitas',
    name: 'Mini corona cracker',
    category: 'Juguetería Comercial',
    badge: 'Corona Cracker',
    shots: '4 tubos · Cracker',
    pricePiece: 200,
    unitLabel: 'Por pieza',
    image: './img/mini-corona-cracker.webp?v=3',
    alt: 'Mini corona cracker de 4 tubos',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-mini-coronas-silbato',
    name: 'Mini coronas silbato',
    category: 'Juguetería Comercial',
    badge: 'Corona Silbato',
    shots: '4 tubos · Silbato',
    pricePiece: 250,
    unitLabel: 'Por pieza',
    image: './img/mini-coronas-silbato.webp?v=3',
    alt: 'Mini coronas silbato de 4 tubos',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-mini-vuelta',
    name: 'Mini vuelta (castillo de maqueta)',
    category: 'Juguetería Comercial',
    badge: 'Pendiente de precio y foto',
    shots: 'Descripción pendiente',
    pricePiece: 0,
    unitLabel: 'Descripción y precio pendiente',
    image: './img/imagen-temporal.svg',
    alt: 'Mini vuelta para castillo de maqueta — Pendiente de foto',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-ollitas-luz',
    name: 'Ollitas de luz',
    category: 'Juguetería Comercial',
    badge: 'Clásico de piso',
    shots: '12 piezas',
    pricePiece: 50,
    unitLabel: 'Paquete (12 pzas)',
    image: './img/prod-26-ollitas-luz.webp?v=7',
    alt: 'Ollitas de luz con 12 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-ovni-mini',
    name: 'Ovni mini',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Vuelo',
    shots: '12 piezas',
    pricePiece: 95,
    unitLabel: 'Caja (12 pzas)',
    image: './img/prod-16-ovni-mini.webp?v=3',
    alt: 'Ovni mini con 12 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-paloma-grande',
    name: 'Paloma grande',
    category: 'Trueno',
    badge: 'Trueno · Alto Impacto',
    shots: '10 piezas',
    pricePiece: 250,
    unitLabel: 'Paquete (10 pzas)',
    image: './img/prod-37-paloma-grande.webp?v=7',
    alt: 'Paloma grande con 10 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-paloma-mediana',
    name: 'Paloma mediana',
    category: 'Trueno',
    badge: 'Trueno',
    shots: '250 piezas',
    pricePiece: 130,
    unitLabel: 'Bolsa (250 pzas)',
    image: './img/prod-36-paloma-mediana.webp?v=3',
    alt: 'Paloma mediana con 250 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-paquete-luzcas',
    name: 'Paquete Luzcas',
    category: 'Paquetes',
    badge: 'Paquete Completo',
    shots: '4 artículos incluidos',
    includes: [
      'Batería 25 tiros',
      'Crisantemo triple 6, 4 y 3"',
      'Crisantemos de 6"',
      'Tubo de 6"'
    ],
    pricePiece: 5250,
    unitLabel: 'Paquete completo',
    image: './img/paquete-luzcas.webp?v=1',
    alt: 'Paquete Luzcas con Batería 25 tiros, Crisantemo triple 6, 4 y 3 pulgadas, Crisantemos de 6 pulgadas y Tubo de 6 pulgadas',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-maqueta-piezas',
    name: 'Piezas y mecanismos de maqueta',
    category: 'Maquetas a Escala',
    badge: 'Sin pólvora · Pendiente de precio',
    shots: 'Ruedas giratorias y componentes',
    pricePiece: 0,
    unitLabel: 'Descripción y precio pendiente',
    image: './img/imagen-temporal.svg',
    alt: 'Piezas y mecanismos giratorios para maqueta a escala — Imagen pendiente',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-pirinolas',
    name: 'Pirinolas',
    category: 'Juguetería Comercial',
    badge: 'Luz + Silbido',
    shots: 'Giro en piso',
    pricePiece: 65,
    unitLabel: 'Por pieza',
    image: './img/prod-13-pirinolas.webp?v=4',
    alt: 'Pirinolas pirotécnicas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-pulgas-colores',
    name: 'Pulgas de colores',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Color',
    shots: '12 piezas',
    pricePiece: 90,
    unitLabel: 'Paquete (12 pzas)',
    image: './img/prod-09-pulgas-colores.webp?v=4',
    alt: 'Pulgas de colores 12 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-r15-avispa-original',
    name: 'R-15 Avispa original',
    category: 'Trueno',
    badge: 'Trueno · Original',
    shots: '100 piezas',
    pricePiece: 110,
    unitLabel: 'Bolsa (100 pzas)',
    image: './img/prod-41-r15-avispa.webp?v=3',
    alt: 'R-15 Avispa original con 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-rollos-mecha-rapida',
    name: 'Rollos de mecha rápida',
    category: 'Profesional 3"–8"',
    badge: 'Pendiente de precio y foto',
    shots: 'Descripción pendiente',
    pricePiece: 0,
    unitLabel: 'Descripción y precio pendiente',
    image: './img/imagen-temporal.svg',
    alt: 'Rollos de mecha rápida — Pendiente de foto',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-silbato-piso',
    name: 'Silbato de piso',
    category: 'Trueno',
    badge: 'Silbato',
    shots: '12 rollos de 12 pzas',
    pricePiece: 90,
    unitLabel: '12 rollos (12 pzas c/u)',
    image: './img/prod-44-silbato-piso.webp?v=3',
    alt: 'Silbato de piso 12 rollos de 12 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-silbato-toro-loco',
    name: 'Silbato toro loco',
    category: 'Trueno',
    badge: 'Silbato + Trueno',
    shots: '4 rollos de 12 pzas',
    pricePiece: 220,
    unitLabel: '4 rollos (12 pzas c/u)',
    image: './img/prod-43-silbato-toro-loco.webp?v=5',
    alt: 'Silbato toro loco 4 rollos de 12 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-sonaja-chica',
    name: 'Sonaja chica',
    category: 'Juguetería Comercial',
    badge: 'Tipo Trabuco',
    shots: 'Luz y cracker',
    pricePiece: 85,
    unitLabel: 'Por pieza',
    image: './img/prod-52-sonaja-chica.webp?v=5',
    alt: 'Sonaja chica FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-tamalitos',
    name: 'Tamalitos',
    category: 'Trueno',
    badge: 'Trueno',
    shots: '25 piezas',
    pricePiece: 95,
    unitLabel: 'Paquete (25 pzas)',
    image: './img/prod-40-tamalitos.webp?v=7',
    alt: 'Tamalitos con 25 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-tormenta-luminosa',
    name: 'Tormenta luminosa',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Luz',
    shots: '35 piezas',
    pricePiece: 95,
    unitLabel: 'Paquete (35 pzas)',
    image: './img/prod-06-tormenta-luminosa.webp?v=4',
    alt: 'Tormenta luminosa con 35 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-trabuco-luz-plato',
    name: 'Trabuco de luz en plato',
    category: 'Juguetería Comercial',
    badge: 'Trabuco · Luz',
    shots: '12 piezas',
    pricePiece: 55,
    unitLabel: 'Paquete (12 pzas)',
    image: './img/prod-51-trabuco-luz-plato.webp?v=7',
    alt: 'Trabuco de luz en plato 12 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-trabuco-mixi',
    name: 'Trabuco mixi',
    category: 'Juguetería Comercial',
    badge: 'Trabuco · Color',
    shots: '10 piezas',
    pricePiece: 85,
    unitLabel: 'Paquete (10 pzas)',
    image: './img/prod-49-trabuco-mixi.webp?v=7',
    alt: 'Trabuco mixi con 10 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-trabucos-especiales',
    name: 'Trabucos especiales',
    category: 'Juguetería Comercial',
    badge: 'Trabuco · Jumbo',
    shots: 'Presentación jumbo',
    pricePiece: 100,
    unitLabel: 'Paquete jumbo',
    image: './img/prod-50-trabucos-especiales.webp?v=7',
    alt: 'Trabucos especiales jumbo FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-tubo-carton-crisantemo',
    name: 'Tubo de cartón para crisantemo',
    category: 'Crisantemos',
    badge: 'Pendiente de precio y foto',
    shots: 'Calibres 2", 3", 4", 6" y 8"',
    defaultOption: '2in',
    options: [
      { key: '2in', toggleLabel: '2"', price: 0, unitLabel: 'Tubo de cartón · 2" (precio pendiente)' },
      { key: '3in', toggleLabel: '3"', price: 0, unitLabel: 'Tubo de cartón · 3" (precio pendiente)' },
      { key: '4in', toggleLabel: '4"', price: 0, unitLabel: 'Tubo de cartón · 4" (precio pendiente)' },
      { key: '6in', toggleLabel: '6"', price: 0, unitLabel: 'Tubo de cartón · 6" (precio pendiente)' },
      { key: '8in', toggleLabel: '8"', price: 0, unitLabel: 'Tubo de cartón · 8" (precio pendiente)' }
    ],
    pricePiece: 0,
    unitLabel: 'Tubo de cartón · 2" (precio pendiente)',
    image: './img/imagen-temporal.svg',
    alt: 'Tubo de cartón para crisantemo calibres 2, 3, 4, 6 y 8 pulgadas — Imagen pendiente',
    inStock: true,
    isTempImage: true,
    featuredLanding: false
  },
  {
    id: 'fx-vara-silbato',
    name: 'Vara de silbato',
    category: 'Trueno',
    badge: 'Vara · Silbato',
    shots: '144 piezas',
    pricePiece: 150,
    unitLabel: 'Gruesa (144 pzas)',
    image: './img/prod-46-vara-silbato.webp?v=5',
    alt: 'Vara de silbato con 144 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-vara-roncadora',
    name: 'Vara roncadora',
    category: 'Trueno',
    badge: 'Vara · Ascenso',
    shots: 'Docena',
    pricePiece: 180,
    unitLabel: 'Docena (12 pzas)',
    image: './img/prod-47-vara-roncadora.webp?v=5',
    alt: 'Vara roncadora por docena FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-vara-urba-silbadora',
    name: 'Vara Urba silbadora original',
    category: 'Trueno',
    badge: 'Vara · Titanio',
    shots: '100 piezas',
    pricePiece: 150,
    unitLabel: 'Paquete (100 pzas)',
    image: './img/prod-45-vara-urba-silbadora.webp?v=5',
    alt: 'Vara Urba silbadora original 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-varitas-cracker',
    name: 'Varitas de cracker',
    category: 'Juguetería Comercial',
    badge: 'Comercial · Cracker',
    shots: '100 piezas',
    pricePiece: 150,
    unitLabel: 'Paquete (100 pzas)',
    image: './img/prod-08-varitas-cracker.webp?v=3',
    alt: 'Varitas de cracker con 100 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-velita-pastelera',
    name: 'Velita pastelera',
    category: 'Juguetería Comercial',
    badge: 'Solo Luz',
    shots: 'Chispa fría',
    pricePiece: 45,
    unitLabel: 'Por pieza',
    image: './img/prod-22-velita-pastelera.webp?v=7',
    alt: 'Velita pastelera FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-volcan-diamantina',
    name: 'Volcán de diamantina',
    category: 'Juguetería Comercial',
    badge: 'Fuente · Destello',
    shots: '25 piezas',
    pricePiece: 90,
    unitLabel: 'Paquete (25 pzas)',
    image: './img/prod-24-volcan-diamantina.webp?v=7',
    alt: 'Volcán de diamantina con 25 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  },
  {
    id: 'fx-volcan-grande-lluvia',
    name: 'Volcán grande de lluvia',
    category: 'Juguetería Comercial',
    badge: 'Fuente · Luz',
    shots: '50 piezas',
    pricePiece: 120,
    unitLabel: 'Paquete (50 pzas)',
    image: './img/prod-23-volcan-grande-lluvia.webp?v=7',
    alt: 'Volcán grande de lluvia con 50 piezas FX Pirotecnia',
    inStock: true,
    isTempImage: false,
    naturalPhoto: true,
    featuredLanding: false
  }
];

/* ==========================================================================
   3. ESTADO GLOBAL COMPARTIDO (LANDING + TIENDA)
   ========================================================================== */
const CART_KEY = 'fx_pirotecnia_prod_cart_v1';
const DELIVERY_KEY = 'fx_pirotecnia_prod_delivery_v1';
const CUSTOMER_KEY = 'fx_pirotecnia_prod_customer_v1';
const ZONE_KEY = 'fx_pirotecnia_prod_zone_v1';
const SHIPPING_KEY = 'fx_pirotecnia_prod_shipping_v1';

const $ = (id) => document.getElementById(id);

const getStore = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
const setStore = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* noop */ }
};

const rawCart = getStore(CART_KEY, []);
const rawDelivery = getStore(DELIVERY_KEY, 'Envíos nacionales');
const rawCustomer = getStore(CUSTOMER_KEY, '');
const rawZone = getStore(ZONE_KEY, '');
const savedShipping = getStore(SHIPPING_KEY, {});

const state = {
  category: 'Todos',
  query: '',
  modes: {},
  cardQty: {},
  cart: Array.isArray(rawCart) ? rawCart : [],
  deliveryMethod: rawDelivery === 'Punto a convenir' ? 'Punto a convenir' : 'Envíos nacionales',
  customerName: typeof rawCustomer === 'string' ? rawCustomer : '',
  deliveryZone: typeof rawZone === 'string' ? rawZone : '',
  shipping: {
    name: typeof savedShipping?.name === 'string' ? savedShipping.name : '',
    phone: typeof savedShipping?.phone === 'string' ? savedShipping.phone : '',
    email: typeof savedShipping?.email === 'string' ? savedShipping.email : '',
    address: typeof savedShipping?.address === 'string' ? savedShipping.address : '',
    zip: typeof savedShipping?.zip === 'string' ? savedShipping.zip : '',
    state: typeof savedShipping?.state === 'string' ? savedShipping.state : '',
    references: typeof savedShipping?.references === 'string' ? savedShipping.references : ''
  },
  lastFocused: null
};

const dom = {
  page: document.body?.dataset?.page || 'landing',
  siteHeader: $('site-header'),
  mobileMenuBtn: $('mobile-menu-btn'),
  mobileNavDrawer: $('mobile-nav-drawer'),
  headerSearchForm: $('header-search-form'),
  headerSearch: $('header-search'),
  mobileSearchForm: $('mobile-search-form'),
  mobileSearch: $('mobile-search'),
  collabList: $('collab-list'),
  landingProductGrid: $('landing-product-grid'),
  catalogSearch: $('catalog-search'),
  categoryPills: $('category-pills'),
  catalogSection: $('catalogo'),
  productGrid: $('product-grid'),
  catalogCount: $('catalog-count'),
  catalogEmpty: $('catalog-empty'),
  resetFiltersBtn: $('reset-filters-btn'),
  catalogInquiryWa: $('catalog-inquiry-wa'),
  emptyInquiryWa: $('empty-inquiry-wa'),
  eventForm: $('event-quote-form'),
  eventType: $('event-type'),
  eventNotes: $('event-notes'),
  eventError: $('event-form-error'),
  eventResult: $('event-quote-result'),
  eventWaLink: $('event-wa-link'),
  announcer: $('sr-announcer'),
  openCartBtn: $('open-cart-btn'),
  closeCartBtn: $('close-cart-btn'),
  clearCartBtn: $('clear-cart-btn'),
  cartOverlay: $('cart-overlay'),
  cartDrawer: $('cart-drawer'),
  cartItemsList: $('cart-items-list'),
  cartEmpty: $('cart-empty'),
  cartFooter: $('cart-drawer-footer'),
  cartDrawerCount: $('cart-drawer-count'),
  cartCustomerName: $('cart-customer-name'),
  cartDeliveryZone: $('cart-delivery-zone'),
  cartTotalAmount: $('cart-total-amount'),
  cartProceedBtn: $('cart-proceed-btn'),
  cartBrowseLink: $('cart-browse-link'),
  headerCartCount: $('header-cart-count'),
  mobileCartBar: $('mobile-cart-bar'),
  mobileCartSummary: $('mobile-cart-summary'),
  pointDeliveryPanel: $('point-delivery-panel'),
  nationalShippingPanel: $('checkout-shipping-form'),
  checkoutHeading: $('checkout-form-heading'),
  checkoutSubheading: $('checkout-form-subheading'),
  checkoutError: $('checkout-form-error'),
  checkoutSubmitBtn: $('checkout-submit-btn'),
  checkoutWaResult: $('checkout-wa-result'),
  checkoutWaLink: $('checkout-wa-link'),
  shipName: $('ship-name'),
  shipPhone: $('ship-phone'),
  shipEmail: $('ship-email'),
  shipAddress: $('ship-address'),
  shipZip: $('ship-zip'),
  shipState: $('ship-state'),
  shipReferences: $('ship-references'),
  ytFacade: $('yt-facade'),
  ytPlayBtn: $('yt-facade-play'),
  ytTriggerBtn: $('yt-play-trigger')
};

/* ==========================================================================
   4. UTILIDADES
   ========================================================================== */
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (v) => String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const clampInt = (v, min, max) => {
  const n = parseInt(String(v), 10);
  if (Number.isNaN(n)) return null;
  return Math.min(max, Math.max(min, n));
};
const money = (n) => (n > 0 ? `$${Number(n).toLocaleString('es-MX')} ${STORE.currency}` : 'A cotizar');
const waUrl = (msg) => {
  const phone = String(STORE.whatsapp || '').replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
};
const announce = (txt) => {
  if (!dom.announcer) return;
  dom.announcer.textContent = '';
  requestAnimationFrame(() => { dom.announcer.textContent = txt; });
};

function getProductCartQty(productId) {
  return state.cart.filter((i) => i.id === productId).reduce((sum, i) => sum + i.qty, 0);
}

/* ==========================================================================
   5. NAVBAR TRANSPARENTE AL INICIO + REDES + COLABORADORES
   ========================================================================== */
function syncNavbarScroll() {
  if (!dom.siteHeader) return;
  const scrolled = window.scrollY > 24;
  if (dom.siteHeader.classList.contains('is-scrolled') !== scrolled) {
    dom.siteHeader.classList.toggle('is-scrolled', scrolled);
  }
}

function hydrateSocialsAndFooter() {
  const year = $('current-year');
  const yrStr = String(new Date().getFullYear());
  if (year && year.textContent !== yrStr) year.textContent = yrStr;
  if (dom.cartCustomerName && state.customerName) {
    dom.cartCustomerName.value = state.customerName;
  }

  document.querySelectorAll('[data-social]').forEach((el) => {
    const key = el.dataset.social;
    const url = String(STORE.socials?.[key] || '').trim();
    if (/^https?:\/\//i.test(url)) {
      if (el.href !== url) el.href = url;
      if (el.target !== '_blank') el.target = '_blank';
      if (el.rel !== 'noopener noreferrer') el.rel = 'noopener noreferrer';
    } else {
      const labels = { tiktok: 'TikTok', facebook: 'Facebook', youtube: 'YouTube' };
      el.title = `${labels[key] || 'Red social'} (enlace pendiente)`;
    }
  });
}

function renderCollaborators() {
  if (!dom.collabList) return;
  if (dom.collabList.children && dom.collabList.children.length === COLLABORATORS.length && !COLLABORATORS.some((c) => c.url)) {
    return;
  }
  dom.collabList.innerHTML = COLLABORATORS.map((c) => {
    const inner = c.logo
      ? `<img src="${esc(c.logo)}" alt="${esc(c.name)}" width="${c.w || 64}" height="${c.h || 22}" decoding="async" />`
      : `<span>${esc(c.name)}</span>`;
    const cls = c.logo ? 'collab-chip collab-chip--logo' : 'collab-chip collab-chip--text';
    const dataAttr = c.slug ? ` data-collab="${esc(c.slug)}"` : '';
    if (/^https?:\/\//i.test(String(c.url || '').trim())) {
      return `<a class="${cls}"${dataAttr} href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" title="Visitar ${esc(c.name)}" aria-label="${esc(c.name)}">${inner}</a>`;
    }
    return `<span class="${cls}"${dataAttr} title="${esc(c.name)}">${inner}</span>`;
  }).join('');
}

/* ==========================================================================
   6. RENDERIZADO DE TARJETAS CON CONTADOR DE PIEZAS Y PRESENTACIÓN
   ========================================================================== */
function resolveProductOption(product, requestedMode) {
  if (Array.isArray(product.options) && product.options.length > 0) {
    const key = requestedMode || product.defaultOption || product.options[0].key;
    const opt = product.options.find((o) => o.key === key) || product.options[0];
    return {
      key: opt.key,
      price: Number(opt.price) || 0,
      unitLabel: opt.unitLabel || product.unitLabel || 'Por pieza',
      shots: opt.shots || product.shots || '',
      hasToggle: product.options.length > 1,
      buttons: product.options.map((o) => ({ key: o.key, label: o.toggleLabel || o.label || o.key }))
    };
  }
  const hasPack = Boolean(product.pricePack);
  const key = hasPack && requestedMode === 'pack' ? 'pack' : 'piece';
  return {
    key,
    price: Number(key === 'pack' ? product.pricePack : product.pricePiece) || 0,
    unitLabel: key === 'pack' ? (product.packLabel || 'Paquete') : (product.pieceLabel || product.unitLabel || 'Por pieza'),
    shots: product.shots || '',
    hasToggle: hasPack,
    buttons: hasPack ? [
      { key: 'piece', label: product.toggleLabelA || 'Pieza' },
      { key: 'pack', label: product.toggleLabelB || 'Paquete' }
    ] : []
  };
}

function productCardHtml(p, idx = 99) {
  const off = p.inStock ? '' : 'disabled';
  const opt = resolveProductOption(p, state.modes[p.id]);
  const price = opt.price;
  const unit = opt.unitLabel;
  const cardQty = state.cardQty[p.id] || 1;
  const inCart = getProductCartQty(p.id);
  const mediaClass = p.isTempImage
    ? 'product-media product-media--temp'
    : (p.naturalPhoto
      ? 'product-media product-media--natural'
      : (p.fullContain ? 'product-media product-media--full-contain' : 'product-media'));
  const badgeClass = p.isTempImage ? 'tech-badge tech-badge--temp' : 'tech-badge';
  const imgPriority = dom.page === 'store' && idx < 2
    ? 'loading="eager" fetchpriority="high" decoding="sync"'
    : 'loading="lazy" decoding="async"';

  const toggleCls = opt.buttons.length > 2 ? `presentation-toggle presentation-toggle--${opt.buttons.length}` : 'presentation-toggle';
  const includesHtml = Array.isArray(p.includes) && p.includes.length
    ? `<ul class="product-includes">${p.includes.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`
    : '';
  const toggleHtml = opt.hasToggle ? `
      <div class="${toggleCls}" role="group" aria-label="Presentación de ${esc(p.name)}">
        ${opt.buttons.map((b) => `<button type="button" class="toggle-btn ${opt.key === b.key ? 'is-selected' : ''}" data-action="mode" data-mode="${esc(b.key)}" data-id="${esc(p.id)}" aria-pressed="${opt.key === b.key}" ${off}>${esc(b.label)}</button>`).join('')}
      </div>` : '';

  return `<article class="product-card" data-product-id="${esc(p.id)}">
    <div class="${mediaClass}">
      <img src="${esc(p.image)}" alt="${esc(p.alt)}" width="600" height="450" ${imgPriority} />
      <span class="${badgeClass}">${esc(p.badge)}</span>
      ${p.inStock ? '' : '<span class="stock-badge">Agotado</span>'}
    </div>
    <div class="product-body">
      <div>
        <div class="product-cat" data-cat-display>${esc(p.category)} · ${esc(opt.shots)}</div>
        <h3 class="product-title">${esc(p.name)}</h3>
        ${includesHtml}
      </div>
      ${toggleHtml}
      <div class="product-footer">
        <div class="product-price-row">
          <div class="price-block">
            <span class="price-amount" data-price-display>${money(price)}</span>
            <span class="price-unit" data-unit-display>${esc(unit)}</span>
          </div>
          <span class="in-cart-chip" data-in-cart-chip ${inCart > 0 ? '' : 'hidden'}>${inCart > 0 ? `${inCart} en carrito` : ''}</span>
        </div>
        <div class="product-actions">
          <div class="qty-control qty-control--card" aria-label="Cantidad de piezas para ${esc(p.name)}">
            <button type="button" class="qty-btn" data-action="card-qty-dec" data-id="${esc(p.id)}" aria-label="Restar pieza a ${esc(p.name)}" ${off}>−</button>
            <input
              type="number"
              class="qty-input"
              min="1"
              max="999"
              step="1"
              inputmode="numeric"
              value="${cardQty}"
              data-action="card-qty-input"
              data-id="${esc(p.id)}"
              aria-label="Cantidad de ${esc(p.name)}"
              ${off}
            />
            <button type="button" class="qty-btn" data-action="card-qty-inc" data-id="${esc(p.id)}" aria-label="Sumar pieza a ${esc(p.name)}" ${off}>+</button>
          </div>
          <button type="button" class="add-btn" data-action="add-product" data-id="${esc(p.id)}" aria-label="Agregar ${esc(p.name)} al carrito" ${off}>${p.inStock ? '+ Agregar' : 'Agotado'}</button>
        </div>
      </div>
    </div>
  </article>`;
}

function updateCardCartBadges() {
  document.querySelectorAll('.product-card').forEach((card) => {
    const id = card.dataset.productId;
    const chip = card.querySelector('[data-in-cart-chip]');
    if (!chip) return;
    const count = getProductCartQty(id);
    chip.hidden = count <= 0;
    if (count > 0) chip.textContent = `${count} en carrito`;
  });
}

function renderLandingFeatured() {
  if (!dom.landingProductGrid) return;
  const featured = PRODUCTS.filter((p) => p.featuredLanding).slice(0, 4);
  dom.landingProductGrid.innerHTML = featured.map((p, idx) => productCardHtml(p, idx)).join('');
}

function syncInquiryLinks() {
  const cleanQ = state.query.trim();
  const msg = cleanQ
    ? `Hola *${STORE.name}*, busco el producto "${cleanQ}" (no lo encontré en el catálogo o lo conozco con otro nombre). ¿Lo manejan o me lo pueden conseguir?`
    : `Hola *${STORE.name}*, estoy buscando un producto que no encontré en el catálogo o lo conozco con otro nombre. ¿Me pueden ayudar a conseguirlo y cotizarlo?`;
  const href = waUrl(msg);
  if (dom.catalogInquiryWa) dom.catalogInquiryWa.href = href;
  if (dom.emptyInquiryWa) dom.emptyInquiryWa.href = href;
}

/* Rendimiento (TBT/INP): el catálogo se pinta por lotes para no bloquear el hilo principal.
   El primer lote cubre la pantalla; el resto se agrega en tareas cortas. Un render nuevo
   (filtro o búsqueda) cancela los lotes pendientes del anterior. */
const CATALOG_FIRST_BATCH = 12;
const CATALOG_NEXT_BATCH = 16;
let catalogRenderToken = 0;

function appendCatalogBatch(items, start, token) {
  if (token !== catalogRenderToken || start >= items.length) return;
  const end = Math.min(items.length, start + CATALOG_NEXT_BATCH);
  let html = '';
  for (let i = start; i < end; i += 1) html += productCardHtml(items[i], i);
  dom.productGrid.insertAdjacentHTML('beforeend', html);
  if (end < items.length) setTimeout(() => appendCatalogBatch(items, end, token), 0);
}

function renderStoreCatalog() {
  if (!dom.productGrid) return;
  const q = norm(state.query);
  const items = PRODUCTS.filter((p) => {
    if (state.category !== 'Todos' && p.category !== state.category) return false;
    return !q || norm(`${p.name} ${p.category} ${p.badge} ${p.shots} ${Array.isArray(p.includes) ? p.includes.join(' ') : ''}`).includes(q);
  });

  if (dom.catalogCount) {
    dom.catalogCount.textContent = `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`;
  }
  if (dom.catalogEmpty) dom.catalogEmpty.hidden = items.length > 0;
  const token = ++catalogRenderToken;
  const firstEnd = Math.min(items.length, CATALOG_FIRST_BATCH);
  let html = '';
  for (let i = 0; i < firstEnd; i += 1) html += productCardHtml(items[i], i);
  dom.productGrid.innerHTML = html;
  if (dom.productGrid.hasAttribute('data-pending')) dom.productGrid.removeAttribute('data-pending');
  if (firstEnd < items.length) setTimeout(() => appendCatalogBatch(items, firstEnd, token), 0);
  syncInquiryLinks();
}

function setSearchQuery(value) {
  state.query = value;
  if (dom.headerSearch && dom.headerSearch.value !== value) dom.headerSearch.value = value;
  if (dom.catalogSearch && dom.catalogSearch.value !== value) dom.catalogSearch.value = value;
  renderStoreCatalog();
}

function setCategory(cat) {
  state.category = cat;
  dom.categoryPills?.querySelectorAll('.filter-pill').forEach((pill) => {
    const active = pill.dataset.category === cat;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  renderStoreCatalog();
}

/* ==========================================================================
   7. CARRITO COMPARTIDO, EDICIÓN MANUAL Y WHATSAPP
   ========================================================================== */
function addToCart(product, quantity = 1, activeMode = 'piece') {
  const qty = Math.max(1, parseInt(String(quantity), 10) || 1);
  const opt = resolveProductOption(product, activeMode);
  const unitPrice = opt.price;
  const presentationLabel = opt.unitLabel;

  const key = `${product.id}::${opt.key}`;
  const existing = state.cart.find((i) => i.key === key);
  if (existing) existing.qty = Math.min(9999, existing.qty + qty);
  else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      presentationLabel,
      unitPrice,
      qty: Math.min(9999, qty)
    });
  }
  setStore(CART_KEY, state.cart);
  renderCart();
  if (dom.headerCartCount) {
    dom.headerCartCount.classList.remove('is-popping');
    void dom.headerCartCount.offsetWidth;
    dom.headerCartCount.classList.add('is-popping');
  }
  announce(`Agregado al carrito: ${qty}x ${product.name} (${presentationLabel})`);
}

function flashBtn(btn, defaultLabel, addedLabel = '✓ Agregado') {
  btn.dataset.origText = btn.dataset.origText || defaultLabel;
  btn.textContent = addedLabel;
  btn.classList.add('is-added');
  clearTimeout(btn._t);
  btn._t = setTimeout(() => {
    btn.textContent = btn.dataset.origText;
    btn.classList.remove('is-added');
  }, 1100);
}

function buildWhatsappMessage(amountTotal, hasUnpriced) {
  const qtyTotal = state.cart.reduce((s, i) => s + i.qty, 0);
  const lines = [
    `Hola *${STORE.name}*, me gustaría realizar el siguiente pedido:`,
    '',
    ...state.cart.map((i) => (
      i.unitPrice > 0
        ? `• ${i.qty}x ${i.name} (${i.presentationLabel} · ${money(i.unitPrice)} c/u) — ${money(i.unitPrice * i.qty)}`
        : `• ${i.qty}x ${i.name} (${i.presentationLabel}) — A cotizar`
    )),
    '',
    `*Total de unidades:* ${qtyTotal}`,
    hasUnpriced
      ? `*Total parcial (con precio):* ${money(amountTotal)} + artículos por cotizar`
      : `*Total estimado:* ${money(amountTotal)}`,
    `*Modalidad:* ${state.deliveryMethod}`
  ];

  if (state.deliveryMethod === 'Envíos nacionales') {
    const s = state.shipping;
    lines.push('', '*Datos del cliente y envío:*');
    if (s.name.trim()) lines.push(`• *Nombre:* ${s.name.trim()}`);
    if (s.phone.trim()) lines.push(`• *Teléfono:* ${s.phone.trim()}`);
    if (s.email.trim()) lines.push(`• *Correo:* ${s.email.trim()}`);
    if (s.address.trim()) lines.push(`• *Dirección:* ${s.address.trim()}`);
    if (s.zip.trim()) lines.push(`• *Código postal:* ${s.zip.trim()}`);
    if (s.state.trim()) lines.push(`• *Estado:* ${s.state.trim()}`);
    if (s.references.trim()) lines.push(`• *Referencias:* ${s.references.trim()}`);
    lines.push('', '¿Me confirman disponibilidad, precios y seguimiento de mi envío nacional?');
  } else {
    const cleanZone = state.deliveryZone.trim();
    const cleanName = state.customerName.trim();
    if (cleanZone) lines.push(`*Zona / Ciudad:* ${cleanZone}`);
    if (cleanName) lines.push(`*Cliente:* ${cleanName}`);
    lines.push('', '¿Me confirman disponibilidad, precios y logística de entrega?');
  }

  return lines.join('\n');
}

function syncCartSummary() {
  const qtyTotal = state.cart.reduce((s, i) => s + i.qty, 0);
  const amountTotal = state.cart.reduce((s, i) => s + (i.unitPrice * i.qty), 0);
  const hasUnpriced = state.cart.some((i) => !i.unitPrice || i.unitPrice <= 0);
  const has = qtyTotal > 0;
  const isNational = state.deliveryMethod === 'Envíos nacionales';

  if (dom.headerCartCount) dom.headerCartCount.textContent = String(qtyTotal);
  if (dom.cartDrawerCount) dom.cartDrawerCount.textContent = `${qtyTotal} ${qtyTotal === 1 ? 'pieza' : 'piezas'}`;
  if (dom.cartTotalAmount) {
    dom.cartTotalAmount.textContent = hasUnpriced && amountTotal > 0
      ? `${money(amountTotal)} + por cotizar`
      : (amountTotal > 0 ? money(amountTotal) : 'A cotizar');
  }

  if (dom.cartEmpty) dom.cartEmpty.hidden = has;
  if (dom.cartFooter) dom.cartFooter.hidden = !has;
  if (dom.clearCartBtn) dom.clearCartBtn.hidden = !has;
  if (dom.mobileCartBar) dom.mobileCartBar.hidden = !has;
  document.body.classList.toggle('has-mobile-cart-bar', has && dom.page !== 'cart');

  if (dom.mobileCartSummary && has) {
    const barAmt = amountTotal > 0 ? money(amountTotal) : 'Cotizar';
    dom.mobileCartSummary.textContent = `Ver carrito (${qtyTotal} ${qtyTotal === 1 ? 'pza' : 'pzas'}) — ${barAmt}`;
  }

  if (dom.cartProceedBtn) {
    dom.cartProceedBtn.href = has ? './carrito.html' : '#';
  }

  if (dom.page === 'cart') {
    if (dom.pointDeliveryPanel) dom.pointDeliveryPanel.hidden = isNational;
    if (dom.nationalShippingPanel) dom.nationalShippingPanel.hidden = !isNational;
    if (dom.checkoutHeading) {
      dom.checkoutHeading.textContent = isNational ? 'Datos del cliente y envío nacional' : 'Datos para punto a convenir';
    }
    if (dom.checkoutSubheading) {
      dom.checkoutSubheading.textContent = isNational
        ? 'Completa los campos requeridos (*) para finalizar tu pedido.'
        : 'Opcional: indícanos tu nombre y zona aproximada para coordinar la entrega.';
    }
    if (dom.checkoutWaResult) dom.checkoutWaResult.hidden = true;
    if (dom.checkoutError) dom.checkoutError.hidden = true;
  }

  updateCardCartBadges();
}

function hydrateShippingInputs() {
  if (!state.shipping.name && state.customerName) {
    state.shipping.name = state.customerName;
  }
  if (dom.shipName) dom.shipName.value = state.shipping.name;
  if (dom.shipPhone) dom.shipPhone.value = state.shipping.phone;
  if (dom.shipEmail) dom.shipEmail.value = state.shipping.email;
  if (dom.shipAddress) dom.shipAddress.value = state.shipping.address;
  if (dom.shipZip) dom.shipZip.value = state.shipping.zip;
  if (dom.shipState) dom.shipState.value = state.shipping.state;
  if (dom.shipReferences) dom.shipReferences.value = state.shipping.references;
}

function handleCheckoutSubmit() {
  if (state.cart.length === 0) return;

  if (state.deliveryMethod === 'Envíos nacionales') {
    const s = state.shipping;
    const phoneDigits = s.phone.replace(/\D/g, '');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email.trim());
    const zipOk = /^\d{5}$/.test(s.zip.trim());

    let msg = '';
    let focusEl = null;
    if (s.name.trim().length < 2) {
      msg = 'Escribe tu nombre completo para registrar el envío.';
      focusEl = dom.shipName;
    } else if (phoneDigits.length < 10) {
      msg = 'Ingresa un número de teléfono válido (al menos 10 dígitos).';
      focusEl = dom.shipPhone;
    } else if (!emailOk) {
      msg = 'Ingresa un correo electrónico válido.';
      focusEl = dom.shipEmail;
    } else if (s.address.trim().length < 5) {
      msg = 'Escribe tu dirección completa (calle, número y colonia).';
      focusEl = dom.shipAddress;
    } else if (!zipOk) {
      msg = 'Ingresa un código postal válido de 5 dígitos.';
      focusEl = dom.shipZip;
    } else if (!s.state.trim()) {
      msg = 'Selecciona tu estado de la lista.';
      focusEl = dom.shipState;
    } else if (s.references.trim().length < 3) {
      msg = 'Agrega referencias de tu domicilio para ubicar mejor la entrega.';
      focusEl = dom.shipReferences;
    }

    if (msg) {
      if (dom.checkoutError) {
        dom.checkoutError.textContent = msg;
        dom.checkoutError.hidden = false;
      }
      focusEl?.focus();
      return;
    }
  }

  if (dom.checkoutError) dom.checkoutError.hidden = true;
  const amountTotal = state.cart.reduce((sum, i) => sum + (i.unitPrice * i.qty), 0);
  const hasUnpriced = state.cart.some((i) => !i.unitPrice || i.unitPrice <= 0);
  const url = waUrl(buildWhatsappMessage(amountTotal, hasUnpriced));

  if (dom.checkoutWaLink) dom.checkoutWaLink.href = url;
  if (dom.checkoutWaResult) dom.checkoutWaResult.hidden = false;
  announce('Pedido listo para enviar por WhatsApp');
  window.open(url, '_blank', 'noopener,noreferrer');
}

function renderCart() {
  syncCartSummary();

  dom.cartItemsList.innerHTML = state.cart.map((i) => {
    const metaPrice = i.unitPrice > 0 ? `${money(i.unitPrice)} c/u` : 'A cotizar';
    const subText = i.unitPrice > 0 ? money(i.unitPrice * i.qty) : 'Por cotizar';
    return `<li class="cart-item" data-cart-key="${esc(i.key)}">
      <div class="cart-item-top">
        <div>
          <h3 class="cart-item-name">${esc(i.name)}</h3>
          <div class="cart-item-meta">${esc(i.presentationLabel)} · ${metaPrice}</div>
        </div>
        <button type="button" class="cart-remove-btn" data-action="remove-item" data-key="${esc(i.key)}" aria-label="Eliminar ${esc(i.name)}">Eliminar</button>
      </div>
      <div class="cart-item-bottom">
        <div class="qty-control" aria-label="Editar cantidad de ${esc(i.name)}">
          <button type="button" class="qty-btn" data-action="qty-dec" data-key="${esc(i.key)}" aria-label="Disminuir cantidad de ${esc(i.name)}">−</button>
          <input
            type="number"
            class="qty-input"
            min="0"
            max="9999"
            step="1"
            inputmode="numeric"
            value="${i.qty}"
            data-action="qty-input"
            data-key="${esc(i.key)}"
            aria-label="Cantidad manual de ${esc(i.name)}"
          />
          <button type="button" class="qty-btn" data-action="qty-inc" data-key="${esc(i.key)}" aria-label="Aumentar cantidad de ${esc(i.name)}">+</button>
        </div>
        <span class="cart-item-subtotal" data-subtotal>${subText}</span>
      </div>
    </li>`;
  }).join('');

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.checked = r.value === state.deliveryMethod;
  });
  if (dom.cartCustomerName) dom.cartCustomerName.value = state.customerName;
  if (dom.cartDeliveryZone) dom.cartDeliveryZone.value = state.deliveryZone;
  if (dom.page === 'cart') hydrateShippingInputs();
}

function toggleDrawer(open) {
  if (open) {
    state.lastFocused = document.activeElement;
    dom.cartOverlay.hidden = false;
    dom.cartDrawer.classList.add('is-open');
    dom.cartDrawer.setAttribute('aria-hidden', 'false');
    dom.openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    dom.closeCartBtn.focus();
  } else {
    dom.cartDrawer.classList.remove('is-open');
    dom.cartDrawer.setAttribute('aria-hidden', 'true');
    dom.openCartBtn.setAttribute('aria-expanded', 'false');
    dom.cartOverlay.hidden = true;
    document.body.style.overflow = '';
    if (state.lastFocused?.focus) state.lastFocused.focus();
  }
}

/* ==========================================================================
   8. COTIZADOR DE EVENTOS / CASTILLOS
   ========================================================================== */
function handleEventQuote(e) {
  e.preventDefault();
  const type = $('event-type').value.trim();
  const date = $('event-date').value.trim();
  const city = $('event-city').value.trim();
  const name = $('event-name').value.trim();
  const notes = (dom.eventNotes?.value || '').trim();

  if (!date || !city || !name) {
    dom.eventError.textContent = 'Completa fecha aproximada, ciudad/empresa y tu nombre para armar la cotización.';
    dom.eventError.hidden = false;
    return;
  }

  dom.eventError.hidden = true;
  const lines = [
    `Hola *${STORE.name}*, solicito cotización de evento o espectáculo a medida:`,
    `• *Servicio / Paquete:* ${type}`,
    `• *Fecha aproximada:* ${date}`,
    `• *Ciudad o Empresa:* ${city}`,
    `• *Contacto:* ${name}`
  ];
  if (notes) lines.push(`• *Espacio / Detalles:* ${notes}`);

  const url = waUrl(lines.join('\n'));
  dom.eventWaLink.href = url;
  dom.eventResult.hidden = false;
  announce('Cotización de evento lista para enviar por WhatsApp');
  window.open(url, '_blank', 'noopener,noreferrer');
}

function bindPackageButtons() {
  document.querySelectorAll('[data-select-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.dataset.selectPackage;
      if (!dom.eventType || !pkg) return;
      dom.eventType.value = pkg;
      dom.eventType.classList.add('is-prefilled');
      setTimeout(() => dom.eventType.classList.remove('is-prefilled'), 1600);
      $('cotizar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => $('event-date')?.focus({ preventScroll: true }), 420);
      announce(`Paquete seleccionado: ${pkg}`);
    });
  });
}

/* ==========================================================================
   9. MENÚ MÓVIL, EVENTOS E INICIALIZACIÓN
   ========================================================================== */
function bindProductGridEvents(gridEl) {
  if (!gridEl) return;

  gridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id, mode } = btn.dataset;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const card = btn.closest('.product-card');
    const qtyInput = card?.querySelector('input[data-action="card-qty-input"]');

    if (action === 'mode') {
      const opt = resolveProductOption(product, mode);
      state.modes[id] = opt.key;
      card.querySelectorAll('.toggle-btn').forEach((t) => {
        const sel = t.dataset.mode === opt.key;
        t.classList.toggle('is-selected', sel);
        t.setAttribute('aria-pressed', String(sel));
      });
      const priceEl = card.querySelector('[data-price-display]');
      const unitEl = card.querySelector('[data-unit-display]');
      const catEl = card.querySelector('[data-cat-display]');
      if (priceEl) priceEl.textContent = money(opt.price);
      if (unitEl) unitEl.textContent = opt.unitLabel;
      if (catEl) catEl.textContent = `${product.category} · ${opt.shots}`;
    } else if (action === 'card-qty-inc' && product.inStock) {
      const next = Math.min(999, (state.cardQty[id] || 1) + 1);
      state.cardQty[id] = next;
      if (qtyInput) qtyInput.value = String(next);
    } else if (action === 'card-qty-dec' && product.inStock) {
      const next = Math.max(1, (state.cardQty[id] || 1) - 1);
      state.cardQty[id] = next;
      if (qtyInput) qtyInput.value = String(next);
    } else if (action === 'add-product' && product.inStock) {
      const activeMode = resolveProductOption(product, state.modes[id]).key;
      const qty = clampInt(qtyInput ? qtyInput.value : state.cardQty[id], 1, 999) || 1;
      addToCart(product, qty, activeMode);
      state.cardQty[id] = 1;
      if (qtyInput) qtyInput.value = '1';
      flashBtn(btn, '+ Agregar', qty > 1 ? `✓ +${qty} pzas` : '✓ Agregado');
    }
  });

  gridEl.addEventListener('input', (e) => {
    const input = e.target.closest('input[data-action="card-qty-input"]');
    if (!input) return;
    const val = clampInt(input.value, 1, 999);
    if (val !== null) state.cardQty[input.dataset.id] = val;
  });

  gridEl.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-action="card-qty-input"]');
    if (!input) return;
    const val = clampInt(input.value, 1, 999) || 1;
    state.cardQty[input.dataset.id] = val;
    input.value = String(val);
  });
}

function setMobileMenu(open) {
  if (!dom.mobileNavDrawer || !dom.mobileMenuBtn) return;
  dom.mobileNavDrawer.hidden = !open;
  dom.mobileMenuBtn.setAttribute('aria-expanded', String(open));
  dom.mobileMenuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');

  if (open) {
    dom.mobileMenuBtn.classList.remove('is-bursting');
    dom.mobileNavDrawer.classList.remove('is-entering');
    void dom.mobileMenuBtn.offsetWidth;
    dom.mobileMenuBtn.classList.add('is-bursting');
    dom.mobileNavDrawer.classList.add('is-entering');
    clearTimeout(dom.mobileMenuBtn._burstTimer);
    dom.mobileMenuBtn._burstTimer = setTimeout(() => {
      dom.mobileMenuBtn?.classList.remove('is-bursting');
    }, 560);
  }
}

function activateYoutubeFacade() {
  if (!dom.ytFacade) return;
  if (dom.ytFacade.dataset.loaded === '1') return;

  const videoSrc = dom.ytFacade.dataset.videoSrc;
  if (!videoSrc) return;

  dom.ytFacade.dataset.loaded = '1';
  dom.ytFacade.innerHTML = `<video src="${esc(videoSrc)}" controls autoplay playsinline preload="auto" aria-label="Desempeño real de bombas profesionales FX Pirotecnia"></video>`;
  const vid = dom.ytFacade.querySelector('video');
  vid?.play?.()?.catch?.(() => {});
  if (dom.ytTriggerBtn) {
    dom.ytTriggerBtn.disabled = true;
    dom.ytTriggerBtn.textContent = 'Reproduciendo video...';
  }
}

function bindEvents() {
  window.addEventListener('scroll', syncNavbarScroll, { passive: true });

  dom.mobileMenuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = !dom.mobileNavDrawer.hidden;
    setMobileMenu(!isOpen);
  });

  dom.mobileNavDrawer?.querySelectorAll('[data-mobile-link]').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (dom.mobileNavDrawer && !dom.mobileNavDrawer.hidden) {
      if (!dom.mobileNavDrawer.contains(e.target) && !dom.mobileMenuBtn?.contains(e.target)) {
        setMobileMenu(false);
      }
    }
  });

  dom.headerSearchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = (dom.headerSearch?.value || '').trim();
    if (dom.page === 'store') {
      setSearchQuery(q);
    } else {
      window.location.href = q ? `./tienda.html?q=${encodeURIComponent(q)}` : './tienda.html';
    }
  });

  dom.mobileSearchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = (dom.mobileSearch?.value || '').trim();
    window.location.href = q ? `./tienda.html?q=${encodeURIComponent(q)}` : './tienda.html';
  });

  dom.headerSearch?.addEventListener('input', (e) => {
    if (dom.page === 'store') setSearchQuery(e.target.value);
  });

  dom.catalogSearch?.addEventListener('input', (e) => setSearchQuery(e.target.value));
  dom.categoryPills?.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (pill?.dataset.category) setCategory(pill.dataset.category);
  });
  dom.resetFiltersBtn?.addEventListener('click', () => { setSearchQuery(''); setCategory('Todos'); });

  bindProductGridEvents(dom.landingProductGrid);
  bindProductGridEvents(dom.productGrid);

  dom.cartItemsList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, key } = btn.dataset;
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    if (action === 'qty-inc') state.cart[idx].qty = Math.min(9999, state.cart[idx].qty + 1);
    else if (action === 'qty-dec') { if (--state.cart[idx].qty <= 0) state.cart.splice(idx, 1); }
    else if (action === 'remove-item') state.cart.splice(idx, 1);
    setStore(CART_KEY, state.cart);
    renderCart();
  });

  dom.cartItemsList.addEventListener('input', (e) => {
    const input = e.target.closest('input[data-action="qty-input"]');
    if (!input) return;
    const idx = state.cart.findIndex((i) => i.key === input.dataset.key);
    if (idx === -1) return;
    const raw = input.value.trim();
    if (raw === '') return;
    const val = clampInt(raw, 0, 9999);
    if (val === null || val === 0) return;

    state.cart[idx].qty = val;
    setStore(CART_KEY, state.cart);
    const row = input.closest('.cart-item');
    const subEl = row?.querySelector('[data-subtotal]');
    if (subEl) subEl.textContent = state.cart[idx].unitPrice > 0 ? money(state.cart[idx].unitPrice * val) : 'Por cotizar';
    syncCartSummary();
  });

  dom.cartItemsList.addEventListener('change', (e) => {
    const input = e.target.closest('input[data-action="qty-input"]');
    if (!input) return;
    const idx = state.cart.findIndex((i) => i.key === input.dataset.key);
    if (idx === -1) return;
    const raw = input.value.trim();
    if (raw === '') {
      input.value = String(state.cart[idx].qty);
      return;
    }
    const val = clampInt(raw, 0, 9999);
    if (val === null) {
      input.value = String(state.cart[idx].qty);
      return;
    }
    if (val === 0) state.cart.splice(idx, 1);
    else state.cart[idx].qty = val;
    setStore(CART_KEY, state.cart);
    renderCart();
  });

  dom.cartItemsList.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.matches('input[data-action="qty-input"]')) {
      e.preventDefault();
      e.target.blur();
    }
  });

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.deliveryMethod = e.target.value;
      setStore(DELIVERY_KEY, state.deliveryMethod);
      syncCartSummary();
    });
  });

  dom.cartCustomerName?.addEventListener('input', (e) => {
    state.customerName = e.target.value;
    setStore(CUSTOMER_KEY, state.customerName);
    syncCartSummary();
  });

  dom.cartDeliveryZone?.addEventListener('input', (e) => {
    state.deliveryZone = e.target.value;
    setStore(ZONE_KEY, state.deliveryZone);
    syncCartSummary();
  });

  const shippingBindings = [
    [dom.shipName, 'name'],
    [dom.shipPhone, 'phone'],
    [dom.shipEmail, 'email'],
    [dom.shipAddress, 'address'],
    [dom.shipZip, 'zip'],
    [dom.shipState, 'state'],
    [dom.shipReferences, 'references']
  ];
  shippingBindings.forEach(([el, key]) => {
    if (!el) return;
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, (e) => {
      state.shipping[key] = e.target.value;
      setStore(SHIPPING_KEY, state.shipping);
      if (dom.checkoutError) dom.checkoutError.hidden = true;
      if (dom.checkoutWaResult) dom.checkoutWaResult.hidden = true;
    });
  });

  dom.checkoutSubmitBtn?.addEventListener('click', handleCheckoutSubmit);

  dom.ytPlayBtn?.addEventListener('click', activateYoutubeFacade);
  dom.ytTriggerBtn?.addEventListener('click', activateYoutubeFacade);

  bindPackageButtons();

  dom.openCartBtn?.addEventListener('click', () => toggleDrawer(true));
  dom.mobileCartBar?.addEventListener('click', () => toggleDrawer(true));
  dom.closeCartBtn?.addEventListener('click', () => toggleDrawer(false));
  dom.cartOverlay?.addEventListener('click', () => toggleDrawer(false));
  dom.cartBrowseLink?.addEventListener('click', () => {
    if (dom.page === 'store') toggleDrawer(false);
  });
  dom.clearCartBtn?.addEventListener('click', () => {
    state.cart = [];
    setStore(CART_KEY, []);
    renderCart();
    announce('Carrito vaciado');
  });

  dom.eventForm?.addEventListener('submit', handleEventQuote);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dom.cartDrawer?.classList.contains('is-open')) toggleDrawer(false);
      if (dom.mobileNavDrawer && !dom.mobileNavDrawer.hidden) setMobileMenu(false);
    }
  });
}

const deferTask = (fn) => {
  if (typeof setTimeout === 'function') setTimeout(fn, 0);
  else fn();
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('link[rel="preload"][as="style"]').forEach((l) => { l.rel = 'stylesheet'; });
  syncNavbarScroll();
  renderCollaborators();

  if (dom.page === 'landing') {
    const initialQty = state.cart.reduce((s, i) => s + i.qty, 0);
    if (dom.headerCartCount) dom.headerCartCount.textContent = String(initialQty);
    bindEvents();

    deferTask(() => {
      hydrateSocialsAndFooter();
      renderCart();
      deferTask(() => {
        renderLandingFeatured();
      });
    });
    return;
  }

  hydrateSocialsAndFooter();

  if (dom.page === 'store') {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q') || '';
    if (initialQuery) {
      state.query = initialQuery;
      if (dom.headerSearch) dom.headerSearch.value = initialQuery;
      if (dom.catalogSearch) dom.catalogSearch.value = initialQuery;
    }
    renderStoreCatalog();
  }

  renderCart();
  bindEvents();
});
