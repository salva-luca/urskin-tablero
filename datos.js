// Tablero de la cuenta Urskin (uso interno: Salva + Ale). Todo el contenido está acá.
// Fechas AAAA-MM-DD. Estados: "hecho", "en curso", "próximo", "pausa", "a definir".
window.URS = {
  actualizado: "2026-12-18",
  lanzamiento: "2027-01-15",
  desde: "2026-12-14",
  hasta: "2027-01-24",
  links: {
    trello: "https://trello.com/b/b0aOf9XV/urskin-puesta-en-marcha-t1",
    maqueta: "https://salva-luca.github.io/urskin-tablero/propuesta/",
    carpeta: "Dropbox › Claude Code › Urskin"
  },

  resumen: "Rutinas de cuidado coreanas para hombres, en Tienda Nube con pauta en Meta. Estuvo frenado un mes esperando la mercadería; se reactivó el 16/12. Ahora: fotos de producto, tienda, arquitectura de campaña y anuncios. Tarjeta, dominio y redes quedan en pausa.",

  hitos: [
    { f: "2026-12-18", t: "Reunión con el cliente" },
    { f: "2026-12-30", t: "Tienda lista" },
    { f: "2027-01-08", t: "Piezas listas" },
    { f: "2027-01-12", t: "OK cliente" },
    { f: "2027-01-15", t: "Lanzamiento" }
  ],

  // piezas: [hechas, total, "nombre"]
  frentes: [
    { id: "fotos", titulo: "Fotos de producto", estado: "en curso", quien: "Ale (fotos) · Salva (renders)",
      que: "Fotos de referencia sacadas (17/12). Prioridad 1: renders de catálogo con el envase exacto (frente, dorso, textura y en la mano).",
      piezas: [6, 6, "SKU fotografiados"],
      barras: [{ d: "2026-12-16", h: "2026-12-17", t: "Fotos" }, { d: "2026-12-18", h: "2026-12-22", t: "Renders" }] },
    { id: "tienda", titulo: "Tienda Nube", estado: "en curso", quien: "Salva (diseño con Ale)",
      que: "Diseño de Ale sobre Ipanema recibido (17/12) y pasado a la propuesta navegable. Sigue: la ficha de producto y la implementación en el subdominio de prueba.",
      barras: [{ d: "2026-12-16", h: "2026-12-16", t: "Estructura" }, { d: "2026-12-17", h: "2026-12-17", t: "Diseño" }, { d: "2026-12-18", h: "2026-12-30", t: "Implementación" }] },
    { id: "fichas", titulo: "Fichas de producto", estado: "próximo", quien: "Salva",
      que: "Nombre, para qué sirve en una línea, cómo se usa, para quién y qué tiene. Sale de la tienda de Asia Oriental y de lo que dice el envase: el cliente no las va a validar, así que no se inventa nada.",
      piezas: [0, 6, "fichas"],
      barras: [{ d: "2026-12-19", h: "2026-12-22", t: "Fichas" }] },
    { id: "arquitectura", titulo: "Arquitectura de campaña", estado: "en curso", quien: "Salva",
      que: "1 campaña de ventas, 1 conjunto amplio, 6 anuncios de lanzamiento. Pixel, catálogo y UTMs antes de prender.",
      barras: [{ d: "2026-12-16", h: "2026-12-16", t: "Borrador" }, { d: "2027-01-04", h: "2027-01-06", t: "Pixel y catálogo" }] },
    { id: "estaticos", titulo: "Estáticos", estado: "próximo", quien: "Ale",
      que: "24 piezas (12 por contrato): 6 ángulos × 4 formatos, en 1:1, 4:5 y 9:16.",
      piezas: [0, 24, "estáticos"],
      barras: [{ d: "2026-12-28", h: "2027-01-08", t: "Estáticos" }] },
    { id: "videos", titulo: "Videos IA", estado: "próximo", quien: "Salva",
      que: "6 videos de 15 a 20 segundos, uno por ángulo, con el producto real y casting argentino. Tono comercial: una crema y chau.",
      piezas: [0, 6, "videos"],
      barras: [{ d: "2026-12-28", h: "2027-01-08", t: "Videos" }] },
    { id: "lanzamiento", titulo: "Aprobación y lanzamiento", estado: "próximo", quien: "Cliente → Salva",
      que: "Ronda de aprobación, carga de anuncios, QA y salida.",
      barras: [{ d: "2027-01-12", h: "2027-01-12", t: "OK" }, { d: "2027-01-13", h: "2027-01-14", t: "QA" }, { d: "2027-01-15", h: "2027-01-15", t: "Salida" }] }
  ],

  hecho: [
    { t: "Propuesta aprobada", f: "2026-09-30" },
    { t: "Nombre de marca: Urskin (antes Dermiko)", f: "2026-11-02" },
    { t: "Gmail urskinargentina@gmail.com", f: "2026-11-02" },
    { t: "Tienda Nube «Urskin» creada, Salva administrador", f: "2026-11-02" },
    { t: "Portfolio de Meta «Urskin», Salva con control total", f: "2026-11-02" },
    { t: "Recomendación de pauta: piso ARS 200.000/mes", f: "2026-11-02" },
    { t: "Productos en nuestras manos", f: "2026-12-16" },
    { t: "Brandbook y assets de Ale", f: "2026-12-16" },
    { t: "Estructura de la tienda y maqueta de home y ficha", f: "2026-12-16" },
    { t: "Arquitectura de campaña (borrador)", f: "2026-12-16" },
    { t: "Ángulos, copys y guiones con auditoría de Meta (borrador)", f: "2026-12-16" },
    { t: "Propuesta de diseño de la tienda (inicio, catálogo y ficha) y fotos de frente de los 6 productos con IA", f: "2026-12-16" },
    { t: "Fotos de referencia de los 6 productos", f: "2026-12-17" },
    { t: "Brandbook corregido (sin «Dermiko»)", f: "2026-12-17" },
    { t: "Diseño de la tienda de Ale (Web-Base) aplicado a la propuesta", f: "2026-12-17" },
    { t: "Anuncios, estáticos y videos sin «3 pasos», con tono más comercial", f: "2026-12-18" },
    { t: "Kit de SKU: los 6 productos con vistas reales, escala, colores, texto exacto y errores de la IA", f: "2026-12-18" },
    { t: "Datos provisorios de los 6 SKU (de la tienda de Asia): 2 Dr. Geo, 3 SCINIC todo en uno y 1 bálsamo SCINIC", f: "2026-12-16" }
  ],

  // Pedido de piezas a Ale para la tienda (diseño Ipanema). quien: "Ale" o "Salva". estado: "pendiente", "en curso", "entregado", "aprobado"
  pedido: {
    fecha: "2026-12-21",
    propuesta: "https://salva-luca.github.io/urskin-tablero/propuesta/",
    intro: "✅ Ale entregó el diseño de la tienda (Web-Base, 17/12) y ya está aplicado a la propuesta. Lo que sigue abierto de esta lista son las piezas sueltas. Antes: para avanzar más rápido, Salva armó la propuesta completa de la tienda sobre el brandbook: inicio, catálogo y ficha, en compu y celular, con las fotos de los productos reales hechas con IA. Lo que queda para Ale es revisarla y ajustarla, y sumar las piezas de identidad. Ipanema no tiene medidas fijas (se adapta a la proporción de cada imagen), así que las fijamos nosotros.",
    reglas: [
      "La propuesta se ve en el link de arriba. El botón «Ver secciones de Ipanema» muestra a qué sección de Tienda Nube corresponde cada bloque.",
      "Sin texto dentro de las imágenes del carrusel y los banners: título, bajada y botón los carga Ipanema.",
      "El producto es el real, exacto: Dr. Geo y SCINIC con su envase. El packaging Urskin del brandbook no aparece en la tienda.",
      "Se organiza por necesidad (hidratación, calma, cara apagada, labios), no por pasos: los productos son todo en uno.",
      "JPG (o PNG si tiene transparencia), sRGB, de menos de 500 KB. Íconos y logo en SVG. Nombre de archivo = código de la pieza.",
      "Lo que entregue Ale va a Dropbox › Claude Code › Urskin › 04 Tienda › diseño › de Ale."
    ],
    grupos: [
      { g: "Revisión", items: [
        { id: "A00", estado: "entregado", p: "Revisar y ajustar la propuesta", d: "Ver la propuesta en compu y celular y marcar qué cambiar (colores, jerarquías, fotos, textos). Salva aplica los cambios.", compu: "1440 de ancho", cel: "390 de ancho", f: "Comentarios o Figma", quien: "Ale" }
      ]},
      { g: "Identidad", items: [
        { id: "A01", p: "Logo del encabezado", d: "Versión crema para el encabezado azul oscuro (ya está en la propuesta) y versión azul para los mails de la tienda. Confirmar que es la definitiva.", compu: "SVG + PNG de 600 × 200", cel: "El mismo", f: "SVG y PNG transparente", quien: "Ale" },
        { id: "A02", p: "Favicon", d: "El isologo, que se lea a 16 px en la pestaña del navegador.", compu: "512 × 512", cel: "—", f: "PNG", quien: "Ale" },
        { id: "A03", p: "Imagen para compartir", d: "La que aparece cuando se comparte el link por WhatsApp o redes.", compu: "1200 × 630", cel: "—", f: "JPG", quien: "Ale" }
      ]},
      { g: "Página de inicio", items: [
        { id: "A04", p: "Imagen del carrusel principal", d: "En la propuesta es una composición con 3 productos sobre azul con trama. Salva la exporta como imagen; Ale aprueba o propone otra (por ejemplo, retrato de un hombre de 35 a 50).", compu: "1920 × 800", cel: "1080 × 1350", f: "JPG", quien: "Salva" },
        { id: "A05", p: "Banners de las 4 necesidades", d: "Hidratación · Calma · Cara apagada · Labios, cada uno con su color de la paleta y su producto.", compu: "1080 × 1080", cel: "La misma", f: "JPG", quien: "Salva" },
        { id: "A06", p: "Fondo de la frase de cierre", d: "Azul oscuro con la trama de poros y caracteres coreanos de acento.", compu: "1920 × 700", cel: "1080 × 1350", f: "JPG", quien: "Salva" },
        { id: "A07", p: "Íconos de la propuesta (4)", d: "Ya se usan los del brandbook: cabeza con +, dosificador, símbolo masculino, frasco con hoja. Ale confirma o cambia.", compu: "SVG", cel: "El mismo", f: "SVG", quien: "Ale" }
      ]},
      { g: "Productos", items: [
        { id: "A11", p: "Fotos de catálogo de los 6 productos", d: "El frente ya está hecho con IA (en la propuesta). Faltan dorso, textura y en la mano. Ale aprueba la dirección de arte.", compu: "1500 × 1500", cel: "La misma", f: "JPG", quien: "Salva" },
        { id: "A12", p: "Cabecera de cada categoría", d: "Opcional: en la propuesta es un bloque azul con título, sin imagen.", compu: "1920 × 500", cel: "1080 × 600", f: "JPG", quien: "Salva" }
      ]},
      { g: "Páginas", items: [
        { id: "A13", p: "Imagen de «Nosotros»", d: "Acompaña el punto de partida y la misión. Puede ser foto con tratamiento risográfico del brandbook.", compu: "1920 × 700", cel: "1080 × 1080", f: "JPG", quien: "Ale" },
        { id: "A15", p: "Pop-up de bienvenida", d: "Solo si damos descuento en la primera compra o por suscribirse (a definir).", compu: "800 × 800", cel: "El mismo", f: "JPG", quien: "Ale" }
      ]}
    ],
    implementacion: [
      "Configuro Ipanema: colores, tipografías, encabezado, pie y botones según el brandbook.",
      "Armo las secciones de la home en el orden del diseño de Ale y cargo cada imagen en su versión compu y celular.",
      "Cargo los 6 productos con sus fotos, textos, precio, stock y categorías.",
      "Armo las páginas, las preguntas frecuentes, el botón de arrepentimiento y el link a Defensa del Consumidor.",
      "Reviso todo en compu y celular con capturas, y se lo paso a Ale para la primera ronda."
    ]
  },

  // lado: "nos" (Salva y Ale) o "cliente"
  proximos: [
    { t: "Presentar el avance de la tienda y estáticos al cliente", quien: "Ale + Salva", lado: "nos", f: "2026-12-18", estado: "en curso" },
    { t: "Revisar ángulos, copys y guiones", quien: "Ale + Salva", lado: "nos", f: "2026-12-19" },
    { t: "Prioridad 1: renders de catálogo con el envase exacto", quien: "Salva", lado: "nos", f: "2026-12-22", estado: "en curso" },
    { t: "Prioridad 1: ficha de producto (datos de Asia, sin inventar)", quien: "Salva", lado: "nos", f: "2026-12-22" },
    { t: "Armar categorías, menú y páginas en Tienda Nube", quien: "Salva", lado: "nos", f: "2026-12-23" },
    { t: "Implementación de la tienda", quien: "Salva", lado: "nos", f: "2026-12-30" },
    { t: "Medir con regla un Dr. Geo, un SCINIC y el bálsamo; fotos de textura del Dr. Geo Cica e Hydro y del bálsamo aplicado", quien: "Ale + Salva", lado: "nos", f: "2026-12-21" },
    { t: "Nombres finales de los 6 SKU, precio en Urskin y EAN correcto de los Dr. Geo", quien: "Cliente (vía Salva)", lado: "cliente", f: "2026-12-18" },
    { t: "Aprobar el monto de pauta mensual", quien: "Cliente", lado: "cliente", f: "2027-01-06" },
    { t: "Aprobar piezas y campaña", quien: "Cliente", lado: "cliente", f: "2027-01-12" }
  ],

  bloqueado: [
    { t: "Tarjeta para Tienda Nube y Meta Ads", d: "La define Miguel con Tony. Sin tarjeta no se contrata Impulso ni se prende la campaña.", por: "Pausa (Salva)" },
    { t: "Dominio urskin.com.ar", d: "Lucho no pudo registrarlo el 02/11. Mientras tanto, la tienda anda en el subdominio de mitiendanube.com.", por: "Pausa (Salva)" },
    { t: "Página de Facebook + Instagram", d: "Los crea Sherman desde el portfolio. Hacen falta antes de lanzar: el anuncio sale desde la página.", por: "Pausa (Salva)" },
    { t: "Cuenta publicitaria «Urskin - Ads»", d: "En ARS y hora de Buenos Aires. Depende de la tarjeta.", por: "Pausa (Salva)" },
    { t: "Perfiles de redes completos", d: "Foto, portada y destacadas de Ale. Depende de la página y el Instagram.", por: "Pausa (Salva)" },
    { t: "Logística de envíos", d: "Operador, zonas, costo y envío gratis desde qué monto. Despachan desde Barrio Chino.", por: "Cliente" },
    { t: "Pago Nube validado", d: "Selfie con DNI del titular del CUIT. La revisión tarda hasta 3 días hábiles.", por: "Cliente" }
  ],

  tienda: {
    estado: "Propuesta de diseño hecha por Salva sobre el brandbook (inicio, catálogo y ficha, en compu y celular). Ale la revisa; después se arma en Tienda Nube.",
    menu: ["Productos", "¿Qué te pide tu piel?", "Cómo se usa", "Nosotros", "Preguntas"],
    categorias: [
      { n: "Hidratación", d: "Piel seca o tirante · Dr. Geo Moisture y SCINIC Hydro Firming" },
      { n: "Calma", d: "Piel sensible o irritada, post afeitado · Dr. Geo Cica Calming y SCINIC Cica Soothing" },
      { n: "Cara apagada", d: "Cara cansada · SCINIC Vita Tone Up" },
      { n: "Labios", d: "Secos o paspados · SCINIC Black Lip Balm" }
    ],
    home: [
      { s: "Barra de anuncio", c: "Envíos a todo el país · 10% off con transferencia (a confirmar)" },
      { s: "Carrusel principal (1 slide)", c: "«Que los años te queden bien.» Hombre de 45 a 50 + caracteres coreanos. Botones «¿Por dónde empiezo?» y «Ver productos»" },
      { s: "Banner de texto + tarjetas", c: "«Si tenés un minuto, tenés una solución»: tónico + esencia + crema en un solo producto. 01 Lavate la cara · 02 Aplicá el producto · 03 Seguí con tu día" },
      { s: "Banners de categoría (4)", c: "«¿Por dónde empiezo? De cremas, quizás no sabés. De tu cara, sí.» Una frase en primera persona por necesidad: Hidratación · Calma · Cara apagada · Labios" },
      { s: "Productos destacados", c: "Los 6 productos sobre crema" },
      { s: "Íconos informativos (4)", c: "«Hicimos la tarea para que no la hagas vos»: En castellano · En un minuto · Sin prejuicios · Desde Corea" },
      { s: "Imagen + texto a todo el ancho", c: "«Nuestra filosofía»: retrato en risografía con la trama de poros. Botón «Empezá hoy mismo»" },
      { s: "Preguntas frecuentes", c: "Por dónde empiezo, qué es «todo en uno», cuándo se usa, tipo de piel, originales, envíos" },
      { s: "Información de compra", c: "Envíos · medios de pago · compra protegida" }
    ],
    ficha: ["Marca · necesidad", "Nombre del producto y tipo (ej. «Fluido calmante todo en uno · 150 ml»)", "Para qué sirve, en una línea", "Precio, 3 cuotas y precio con transferencia", "Cómo se usa: 01 · 02 · 03", "Para quién es", "Qué tiene: 2 o 3 activos en palabras simples", "Datos: tamaño, textura, origen, marca", "Combinalo con: los de la misma necesidad", "Fotos: frente, dorso, textura y en la mano, sobre crema"],
    paginas: ["Cómo se usa", "Envíos y cambios (pendiente)", "Preguntas frecuentes", "Nosotros", "Botón de arrepentimiento y Defensa del Consumidor (obligatorios)"],
    checklist: [
      { t: "Categorías, menú y páginas", ok: false },
      { t: "Colores y tipografías de la marca en Ipanema", ok: false },
      { t: "Diseño de Ale implementado", ok: false },
      { t: "6 productos con ficha, fotos, precio y stock", ok: false },
      { t: "Medios de pago y checkout probado", ok: false },
      { t: "Envíos configurados", ok: false },
      { t: "Pixel de Meta y catálogo sincronizado", ok: false },
      { t: "Compra de prueba completa", ok: false }
    ]
  },

  campana: {
    presupuesto: "ARS 200.000/mes ≈ 6.600/día (falta aprobación del cliente). Con tarjeta argentina se ve como ~306.000 en el resumen.",
    estructura: {
      campana: "URS | Ventas | Lanzamiento",
      campanaD: "Ventas · Advantage+ · presupuesto de campaña ARS 6.600/día · evento Purchase",
      conjunto: "URS | H 30-55 | AR | Amplio",
      conjuntoD: "Hombres 30 a 55, Argentina (o zonas con envío), sin intereses, ubicaciones Advantage+",
      anuncios: [
        { id: "V01", a: "Una crema y chau", dest: "Hidratación" },
        { id: "V02", a: "Moisture For Men", dest: "ficha" },
        { id: "V03", a: "Sin prejuicios", dest: "inicio" },
        { id: "E01", a: "¿Por dónde empiezo? (4 frases)", dest: "¿Por dónde empiezo?" },
        { id: "E02", a: "Cica Calming, post afeitado", dest: "ficha" },
        { id: "E03", a: "Que los años te queden bien", dest: "inicio" }
      ]
    },
    porque: "Pixel nuevo y presupuesto chico: Meta va a juntar pocas compras por semana. Hay que concentrar la plata: un solo conjunto y pocos anuncios a la vez. Con 30 anuncios juntos, 2 se llevan todo y el resto queda sin muestra.",
    fase0: ["Pixel + API de conversiones desde la integración de Tienda Nube", "Eventos probados con compra de prueba: ViewContent, AddToCart, InitiateCheckout, Purchase", "Catálogo sincronizado (6 SKU)", "UTMs en todos los anuncios", "Límite de gasto de la cuenta = pauta aprobada", "Instagram con contenido mínimo"],
    reglas: [
      "Los primeros 7 días no se toca nada, salvo un rechazo o un link roto.",
      "Antes de pausar, separar «sin muestra» de «no funciona».",
      "Pausar un anuncio cuando gastó 2 veces el precio del producto sin ningún agregado al carrito.",
      "Presupuesto: cambios de 20% como máximo, uno por semana.",
      "Con carritos pero sin compras a los 10 días: revisar la tienda antes que la campaña."
    ],
    fase2: [
      "Entran 2 anuncios nuevos por semana de la recámara, de ángulos distintos.",
      "Con ~1.000 visitas en 30 días: remarketing chico (20% del presupuesto).",
      "Si el costo por compra da, proponer subir la pauta de a 20%."
    ],
    metricas: [
      { m: "CTR de link", p: "¿El anuncio frena el scroll?", r: "> 1%" },
      { m: "Costo por visita", p: "¿El tráfico es razonable?", r: "a calibrar" },
      { m: "Costo por agregado al carrito", p: "Señal temprana, antes de las compras", r: "a calibrar" },
      { m: "Costo por compra", p: "El número que importa", r: "< margen por venta" },
      { m: "ROAS", p: "Ventas sobre inversión", r: "> 1,5 al arranque" },
      { m: "Ticket promedio", p: "¿Llevan más de un producto?", r: "—" }
    ]
  },

  angulos: [
    { id: "A1", n: "Una crema y chau", d: "Tónico, esencia y crema en un solo producto. Te lo ponés y seguís con tu día." },
    { id: "A2", n: "Que los años te queden bien", d: "El tiempo pasa para todos; a algunos les pasa mejor. Un minuto por día." },
    { id: "A3", n: "Sin prejuicios", d: "Te ponés perfume. ¿Por qué no te pondrías crema?" },
    { id: "A4", n: "¿Por dónde empiezo?", d: "Frases en primera persona (piel tirante, cara roja al afeitarse, cara cansada, labios) y el producto para cada una." },
    { id: "A5", n: "Original de Corea", d: "Cosmética coreana importada y original, explicada en castellano, con envíos a todo el país." },
    { id: "A6", n: "Producto héroe", d: "Un producto, qué hace en una línea, precio y 10% off con transferencia. Va a su ficha." }
  ],

  anuncios: [
    { id: "V01", tipo: "Video", ang: "A1", dest: "Hidratación", estado: "borrador",
      textos: ["Tónico, esencia y crema en un solo producto. Te lo ponés después de lavarte la cara y seguís con tu día. Cosmética coreana para hombres, original e importada.", "Si tenés un minuto, tenés una solución: un todo en uno coreano que hidrata sin dejar la cara brillosa.", "Sin rutinas eternas ni estantes llenos de frascos. Una crema y chau."],
      titulares: ["Una crema y chau", "Todo en uno, en un minuto", "Cosmética coreana para hombres"] },
    { id: "V02", tipo: "Video", ang: "A6", dest: "Ficha", estado: "borrador",
      textos: ["Dr. Geo Moisture For Men: gel loción que hidrata en un solo paso y se absorbe en segundos. Para piel seca o tirante. $39.900, 10% off con transferencia.", "Para la piel que queda tirante después de lavarse la cara: un gel loción coreano todo en uno, liviano y sin brillo.", "Original de Corea. Hidrata, no deja brillo y lo usás en un minuto. Envíos a todo el país."],
      titulares: ["Moisture For Men · $39.900", "Hidratación en un paso", "Original de Corea"] },
    { id: "V03", tipo: "Video", ang: "A3", dest: "Inicio", estado: "borrador",
      textos: ["Te ponés perfume. Te cortás el pelo. Te arreglás la barba. ¿Por qué no te pondrías crema?", "Un hombre seguro de sí mismo no pide permiso para cuidarse. Cosmética coreana para hombres, en un solo producto.", "Lo de «esto es de mujer» ya fue. Un todo en uno, un minuto, y seguís con tu día."],
      titulares: ["No pide permiso", "¿Y la crema?", "Cuidarse, sin vueltas"] },
    { id: "E01", tipo: "Estático (carrusel)", ang: "A4", dest: "¿Por dónde empiezo?", estado: "borrador",
      textos: ["«Me lavo la cara y me queda tirante.» «Cada vez que me afeito, me queda roja.» «Dormí ocho horas, pero mi cara dice cuatro.» Elegí tu frase y te mostramos qué usar.", "De cremas, quizás no sabés. De tu cara, sí. Encontrá el producto para lo que te pasa.", "Cuatro necesidades, seis productos coreanos para hombres. Elegí el tuyo."],
      titulares: ["¿Por dónde empiezo?", "Elegí tu frase", "De tu cara, sí sabés"] },
    { id: "E02", tipo: "Estático", ang: "A6", dest: "Ficha", estado: "borrador",
      textos: ["Dr. Geo Cica Calming For Men: fluido con centella asiática que calma la piel después de afeitarte y la hidrata en el mismo paso. $39.900.", "Afeitarte y seguir con tu día. Un todo en uno coreano con cica, pensado para después de la afeitada.", "Para después de afeitarte: calma, hidrata y no deja brillo. Original de Corea, envíos a todo el país."],
      titulares: ["Para después de afeitarte", "Cica Calming · $39.900", "Calma en un paso"] },
    { id: "E03", tipo: "Estático", ang: "A2", dest: "Inicio", estado: "borrador",
      textos: ["El tiempo pasa para todos. Pero mirá a tus amigos: a algunos les pasa mejor.", "Que los años te queden bien. Cuidar tu piel te lleva un minuto por día.", "No se trata de parecer más joven. Se trata de llevar bien los años, sean los que sean."],
      titulares: ["Que los años te queden bien", "A algunos les pasa mejor", "Un minuto por día"] }
  ],

  formatos: ["Producto héroe", "Frase", "Retrato + producto", "Precio y oferta"],
  // matriz[ángulo][formato] = [id, descripción]
  matriz: [
    [["E04", "Tónico + esencia + crema = 1 producto"], ["E05", "«Una crema y chau.»"], ["E06", "El todo en uno al lado del cepillo de dientes"], ["E07", "Todo en uno desde $39.900"]],
    [["E08", "Los 6 productos sobre crema"], ["E03", "«Que los años te queden bien.»"], ["E09", "Retrato de un hombre de 45 a 50 (el de la tienda)"], ["E10", "10% off con transferencia + envíos"]],
    [["E11", "Producto + «¿Por qué no te pondrías crema?»"], ["E12", "«Te ponés perfume. ¿Por qué no te pondrías crema?»"], ["E13", "Hombre con barba aplicándose el producto"], ["E14", "Perfume ✓ Barba ✓ Crema ✓"]],
    [["E15", "Producto + su frase («cara roja» → Cica)"], ["E01", "Las 4 frases en carrusel, cada una con su producto"], ["E16", "Hombre con su frase en primera persona"], ["E17", "Elegí tu frase: 4 necesidades con precio"]],
    [["E18", "Producto + «Original de Corea»"], ["E19", "«Cosmética coreana, explicada en castellano.»"], ["E20", "Retrato + caracteres coreanos"], ["E21", "Importado, original, envíos a todo el país"]],
    [["E02", "Cica Calming + «para después de afeitarte»"], ["E22", "«Un producto. Un minuto.»"], ["E23", "Mano con el producto real"], ["E24", "Producto, beneficio en una línea y precio"]]
  ],
  lanzamientoIds: ["E01", "E02", "E03"],

  videos: [
    { id: "V01", ang: "A1", lanz: true, g: "Se lava la cara y agarra el todo en uno que está al lado del cepillo de dientes", d: "Una presión, se lo pasa y sale del baño. Sobreimpreso: tónico + esencia + crema = 1.", c: "«Una crema y chau.» + producto", estado: "guion" },
    { id: "V02", ang: "A6", lanz: true, g: "Primer plano del Moisture sobre crema; una mano lo agarra", d: "La textura de gel en la mano, se absorbe y la cara queda sin brillo.", c: "Moisture For Men · $39.900", estado: "guion" },
    { id: "V03", ang: "A3", lanz: true, g: "Cortes rápidos: perfume ✓, barba ✓, pelo ✓", d: "Llega la crema: se la pone sin vueltas, gesto de «¿y qué?».", c: "«Un hombre seguro de sí mismo no pide permiso para cuidarse.»", estado: "guion" },
    { id: "V04", ang: "A4", lanz: false, g: "Recién afeitado, frente al espejo. Texto: «Cada vez que me afeito…»", d: "Se pone el Cica Calming y sigue con su día (sin antes y después).", c: "Cica Calming · para después de afeitarte", estado: "guion" },
    { id: "V05", ang: "A2", lanz: false, g: "Un hombre de 50 se cruza con su reflejo en una vidriera y se gusta", d: "Su minuto de la mañana, con calma.", c: "«Que los años te queden bien.»", estado: "guion" },
    { id: "V06", ang: "A5", lanz: false, g: "La caja con caracteres coreanos sobre la mesada", d: "La abre, el producto real, y en pantalla: «Original de Corea. Explicado en castellano.»", c: "Envíos a todo el país", estado: "guion" }
  ],

  auditoria: [
    { p: "V01 · Una crema y chau", r: "cumple", n: "«Hidrata sin dejar brillo» sale de la descripción del fabricante. Sin promesa de resultado." },
    { p: "V02 · Moisture", r: "cumple", n: "«Se absorbe en segundos» y «para piel seca o tirante» salen de la ficha de Asia Oriental. El precio tiene que coincidir con la tienda." },
    { p: "V03 · Sin prejuicios", r: "cumple", n: "Habla de hábitos, no de atributos de la persona." },
    { p: "E01 · Las 4 frases", r: "condición", n: "Siempre en primera persona de un personaje, entre comillas. Nunca como pregunta al que mira («¿Se te pone roja la cara?»)." },
    { p: "E02 · Cica Calming", r: "condición", n: "«Calma la piel» está bien como cosmético. No decir «cura», «elimina la irritación» ni «trata»." },
    { p: "V04 · Post afeitado", r: "riesgo bajo", n: "No mostrar antes y después ni la piel roja en primer plano." },
    { p: "E03 · Frase", r: "cambiado", n: "«Verte bien con los años que tenés» le adjudicaba una edad al que mira: quedó «llevar bien los años, sean los que sean»." },
    { p: "«5 años menos en la cara» (brandbook)", r: "no usar", n: "Promesa de resultado sin respaldo." }
  ],

  marca: {
    concepto: "Que los años te queden bien.",
    talking: "Un hombre seguro de sí mismo no pide permiso para cuidarse.",
    publico: "Hombres de 35 a 50, urbanos, activos, que se miran más que antes (videollamadas, fotos, apps) y no saben por dónde empezar. No están buscando una crema.",
    si: ["«Rutina de cuidado»", "Dolores y beneficios en palabras simples", "Explicar, simplificar, desmitificar, seleccionar", "Postura, sin ser trolls", "El producto real, exacto"],
    no: ["«Skincare»", "Vocabulario cosmético femenino (glow, mimarse)", "Porcentajes de activos y tecnicismos", "«¿Tenés arrugas?», «Si tenés más de 40…»", "Antes y después, promesas de años menos"],
    colores: [
      { n: "Azul oscuro", h: "#111a39", u: "Principal" },
      { n: "Blanco crema", h: "#f7f4ec", u: "Principal" },
      { n: "Azul saturado", h: "#303ccb", u: "Acento" },
      { n: "Celeste", h: "#b0c2fd", u: "Acento suave" },
      { n: "Gris claro", h: "#e3e9ec", u: "Fondos" },
      { n: "Gris de texto", h: "#111111", u: "Texto" },
      { n: "Verde de contraste", h: "#d5ff96", u: "Solo de a poco" }
    ],
    alertas: [
      "Tono más comercial y directo que el brandbook: «simple, una sola crema y chau» (devolución de Ale, 17/12).",
      "El packaging con marca Urskin es aspiracional: se venden Dr. Geo y SCINIC con su envase.",
      "«5 años menos en la cara» no va en anuncios.",
      "Los productos son 5 todo en uno y 1 bálsamo: sin limpiador ni exfoliante. Nada de «3 pasos» de producto; los «3 pasos» del diseño de Ale son de uso (lavate la cara, aplicá, seguí con tu día)."
    ]
  }
};
