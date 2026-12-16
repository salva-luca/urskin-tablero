// Tablero de la cuenta Urskin (uso interno: Salva + Ale). Todo el contenido está acá.
// Fechas AAAA-MM-DD. Estados: "hecho", "en curso", "próximo", "pausa", "a definir".
window.URS = {
  actualizado: "2026-12-16",
  lanzamiento: "2027-01-15",
  desde: "2026-12-14",
  hasta: "2027-01-24",
  links: {
    trello: "https://trello.com/b/b0aOf9XV/urskin-puesta-en-marcha-t1",
    maqueta: "https://claude.ai/artifact/GBNBw3vBDLq4AzHr2KQgZL",
    carpeta: "Dropbox › Claude Code › Urskin"
  },

  resumen: "Rutinas de cuidado coreanas para hombres, en Tienda Nube con pauta en Meta. Estuvo frenado un mes esperando la mercadería; se reactivó el 16/12. Ahora: fotos de producto, tienda, arquitectura de campaña y anuncios. Tarjeta, dominio y redes quedan en pausa.",

  hitos: [
    { f: "2026-12-16", t: "Reactivación", estado: "hecho" },
    { f: "2026-12-18", t: "Fotos de producto" },
    { f: "2026-12-30", t: "Tienda lista" },
    { f: "2027-01-08", t: "Piezas listas" },
    { f: "2027-01-12", t: "Aprobación del cliente" },
    { f: "2027-01-15", t: "Lanzamiento" }
  ],

  // piezas: [hechas, total, "nombre"]
  frentes: [
    { id: "fotos", titulo: "Fotos de producto", estado: "en curso", quien: "Ale",
      que: "Frente, dorso, perfil y en la mano de cada SKU, sobre crema. Después, renders de catálogo con el envase exacto.",
      piezas: [0, 6, "SKU fotografiados"],
      barras: [{ d: "2026-12-16", h: "2026-12-18", t: "Fotos" }, { d: "2026-12-19", h: "2026-12-22", t: "Renders" }] },
    { id: "tienda", titulo: "Tienda Nube", estado: "en curso", quien: "Salva (diseño con Ale)",
      que: "Estructura, maqueta de home y ficha, diseño de Ale sobre Ipanema e implementación en el subdominio de prueba.",
      barras: [{ d: "2026-12-16", h: "2026-12-16", t: "Estructura" }, { d: "2026-12-17", h: "2026-12-23", t: "Diseño" }, { d: "2026-12-24", h: "2026-12-30", t: "Implementación" }] },
    { id: "fichas", titulo: "Fichas de producto", estado: "próximo", quien: "Ale (valida el cliente)",
      que: "Nombre, para qué sirve en una línea, cómo se usa, para quién y qué tiene. Cada beneficio, confirmado por el cliente.",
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
      que: "6 videos de 30 a 45 segundos, uno por ángulo, con el producto real y casting argentino.",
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
    { t: "Datos provisorios de los 6 SKU (de la tienda de Asia): 2 Dr. Geo, 3 SCINIC todo en uno y 1 bálsamo SCINIC", f: "2026-12-16" }
  ],

  // Pedido de piezas a Ale para la tienda (diseño Ipanema). quien: "Ale" o "Salva". estado: "pendiente", "en curso", "entregado", "aprobado"
  pedido: {
    fecha: "2026-12-23",
    intro: "Todo lo que hay que diseñar para la tienda, pieza por pieza. Ipanema no tiene medidas fijas: cada sección se adapta a la proporción de la imagen y acepta una versión para computadora y otra para celular. Por eso fijamos estas medidas, para que todo quede parejo. Ale diseña, Salva implementa en Tienda Nube.",
    reglas: [
      "Sin texto dentro de las imágenes del carrusel y los banners: título, bajada y botón los carga Ipanema, así se leen bien en celular y se pueden cambiar sin rediseñar. Dejar aire para el texto (a la izquierda en compu, arriba en celular).",
      "El producto es el real, exacto: Dr. Geo y SCINIC con su envase. El packaging Urskin del brandbook no aparece en la tienda.",
      "Fondo crema #f7f4ec, colores y tipografías del brandbook. En los textos, nunca «skincare»: «rutina de cuidado».",
      "JPG (o PNG si tiene transparencia), en sRGB, de menos de 500 KB cada una. Íconos y logo en SVG.",
      "Nombre de archivo = código de la pieza + versión, por ejemplo A04-carrusel-compu.jpg y A04-carrusel-celular.jpg.",
      "Se entregan en Dropbox › Claude Code › Urskin › 04 Tienda › diseño › de Ale."
    ],
    grupos: [
      { g: "Diseño general", items: [
        { id: "A00", p: "Diseño de la home y la ficha de producto", d: "Home y ficha, en compu y celular, siguiendo las secciones de Ipanema (ver pestaña Tienda). Base: la maqueta que ya está armada.", compu: "1440 de ancho", cel: "390 de ancho", f: "Figma o PDF", quien: "Ale" }
      ]},
      { g: "Identidad", items: [
        { id: "A01", p: "Logo del encabezado", d: "Versión crema para el encabezado azul oscuro y versión azul para fondos claros (mails de la tienda).", compu: "SVG + PNG de 600 × 200", cel: "El mismo", f: "SVG y PNG transparente", quien: "Ale" },
        { id: "A02", p: "Favicon", d: "El isologo, que se lea a 16 px en la pestaña del navegador.", compu: "512 × 512", cel: "—", f: "PNG", quien: "Ale" },
        { id: "A03", p: "Imagen para compartir", d: "La que aparece cuando se comparte el link por WhatsApp o redes.", compu: "1200 × 630", cel: "—", f: "JPG", quien: "Ale" }
      ]},
      { g: "Página de inicio", items: [
        { id: "A04", p: "Carrusel principal (1 imagen)", d: "El hero: «Que los años te queden bien». Hombre de 35 a 50 o los productos sobre crema.", compu: "1920 × 800", cel: "1080 × 1350", f: "JPG", quien: "Ale" },
        { id: "A05", p: "Banners de categoría (3)", d: "Una por categoría, con su producto. Las categorías se cierran con los 6 productos (el «Limpia · Exfolia · Hidrata» era tentativo).", compu: "1080 × 1080", cel: "La misma", f: "JPG", quien: "Ale" },
        { id: "A06", p: "Imagen + texto", d: "Para el bloque «el punto de partida»: te ves en cámara, notás el cansancio, no sabés por dónde empezar.", compu: "1200 × 1200", cel: "La misma", f: "JPG", quien: "Ale" },
        { id: "A07", p: "Íconos de la propuesta (4)", d: "Explicamos · Simplificamos · Desmitificamos · Seleccionamos. Línea, del set del brandbook.", compu: "SVG cuadrado", cel: "El mismo", f: "SVG", quien: "Ale" },
        { id: "A08", p: "Banner de rutina completa", d: "El combo con su precio y el botón «Quiero la rutina».", compu: "1920 × 700", cel: "1080 × 1080", f: "JPG", quien: "Ale" },
        { id: "A09", p: "Fondo de la frase de cierre", d: "Azul oscuro con la trama de poros, para «Un hombre seguro de sí mismo no pide permiso para cuidarse».", compu: "1920 × 700", cel: "1080 × 1350", f: "JPG", quien: "Ale" },
        { id: "A10", p: "Íconos de compra (3)", d: "Envíos · Medios de pago · Compra protegida.", compu: "SVG cuadrado", cel: "El mismo", f: "SVG", quien: "Ale" }
      ]},
      { g: "Productos", items: [
        { id: "A11", p: "Fotos de catálogo de los 6 productos", d: "Frente, dorso, textura y en la mano, sobre crema. Las hace Salva con IA desde el relevamiento; Ale define la dirección de arte (luz, sombra, encuadre) con una de muestra y aprueba.", compu: "1500 × 1500", cel: "La misma", f: "JPG", quien: "Salva" },
        { id: "A12", p: "Banner de cada categoría", d: "Cabecera de la página de categoría (opcional: si no hay, queda solo el título).", compu: "1920 × 500", cel: "1080 × 600", f: "JPG", quien: "Ale" }
      ]},
      { g: "Páginas", items: [
        { id: "A13", p: "Cabecera de «Nosotros»", d: "Acompaña los 4 párrafos del punto de partida y la misión.", compu: "1920 × 700", cel: "1080 × 1080", f: "JPG", quien: "Ale" },
        { id: "A14", p: "Infografía «Cómo se usa»", d: "Mañana y noche, cuánto tiempo lleva, con los productos reales.", compu: "1080 × 1350", cel: "La misma", f: "JPG", quien: "Ale" },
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
    { t: "Sacar las fotos de los 6 SKU", quien: "Ale", lado: "nos", f: "2026-12-18", estado: "en curso" },
    { t: "Revisar ángulos, copys y guiones", quien: "Ale + Salva", lado: "nos", f: "2026-12-19" },
    { t: "Corregir «Dermiko» en el brandbook", quien: "Ale", lado: "nos", f: "2026-12-19" },
    { t: "Renders de catálogo con el envase exacto", quien: "Salva", lado: "nos", f: "2026-12-22" },
    { t: "Fichas de producto", quien: "Ale", lado: "nos", f: "2026-12-22" },
    { t: "Diseño de la tienda sobre Ipanema", quien: "Ale", lado: "nos", f: "2026-12-23" },
    { t: "Armar categorías, menú y páginas en Tienda Nube", quien: "Salva", lado: "nos", f: "2026-12-23" },
    { t: "Implementación de la tienda", quien: "Salva", lado: "nos", f: "2026-12-30" },
    { t: "Nombres finales de los 6 SKU, precio en Urskin y EAN correcto de los Dr. Geo", quien: "Cliente (vía Salva)", lado: "cliente", f: "2026-12-18" },
    { t: "Validar beneficios y modo de uso de cada producto", quien: "Cliente", lado: "cliente", f: "2026-12-23" },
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
    estado: "Estructura y maqueta listas. Falta el diseño final de Ale y armarla en Tienda Nube.",
    menu: ["Armá tu rutina", "Productos", "Cómo se usa", "Preguntas", "Nosotros"],
    categorias: [
      { n: "01 Limpia", d: "Limpiadores" },
      { n: "02 Exfolia", d: "Exfoliantes" },
      { n: "03 Hidrata", d: "Cremas, sérums, contorno, protector" },
      { n: "Rutinas completas", d: "Combos de 2 o 3 pasos con descuento: destino de los anuncios de marca" }
    ],
    home: [
      { s: "Barra de anuncio", c: "Envíos a todo el país · cuotas sin interés (a confirmar)" },
      { s: "Carrusel principal", c: "«Que los años te queden bien.» + 3 pasos, 3 minutos + botón «Armá tu rutina»" },
      { s: "Banners de categoría", c: "Tarjetas 01 Limpia · 02 Exfolia · 03 Hidrata" },
      { s: "Productos destacados", c: "Los 6 SKU sobre crema" },
      { s: "Imagen + texto", c: "«No hablamos de skincare. Hablamos de una rutina.»" },
      { s: "Íconos informativos", c: "Explicamos · Simplificamos · Desmitificamos · Seleccionamos" },
      { s: "Banner de rutina completa", c: "Combo de 3 pasos con su precio" },
      { s: "Preguntas frecuentes", c: "Por dónde empiezo, cuánto tarda, por qué coreano, envíos" },
      { s: "Frase de cierre", c: "«Un hombre seguro de sí mismo no pide permiso para cuidarse.»" },
      { s: "Info de compra", c: "Envíos · medios de pago · compra protegida" }
    ],
    ficha: ["Nombre + paso (ej. «Paso 03 · Hidrata»)", "Para qué sirve, en una línea", "Precio, cuotas y comprar", "Cómo se usa: 3 viñetas", "Para quién es", "Qué tiene: 2 o 3 activos en palabras simples", "Presentación, origen y marca", "Combinalo con: los otros pasos", "Fotos: frente, dorso, textura y en la mano, sobre crema"],
    paginas: ["Cómo armar tu rutina", "Envíos y cambios (pendiente)", "Preguntas frecuentes", "Nosotros", "Botón de arrepentimiento y Defensa del Consumidor (obligatorios)"],
    checklist: [
      { t: "Categorías, menú y páginas", ok: false },
      { t: "Colores y tipografías de la marca en Ipanema", ok: false },
      { t: "Diseño de Ale implementado", ok: false },
      { t: "6 productos con ficha, fotos, precio y stock", ok: false },
      { t: "Combo de rutina completa", ok: false },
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
        { id: "V01", a: "Rutina 3 min", dest: "combo" },
        { id: "V02", a: "Hidratante", dest: "ficha" },
        { id: "V03", a: "«De mujer» ya fue", dest: "combo" },
        { id: "E01", a: "Tarjetas 01·02·03", dest: "combo" },
        { id: "E02", a: "Producto + beneficio", dest: "ficha" },
        { id: "E03", a: "Que los años te queden bien", dest: "combo" }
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
      { m: "Ticket promedio", p: "¿Funciona el combo?", r: "—" }
    ]
  },

  angulos: [
    { id: "A1", n: "3 minutos", d: "3 pasos, 3 minutos, mañana y noche. Se acabó el «no sé por dónde empezar»." },
    { id: "A2", n: "Que los años te queden bien", d: "El concepto de marca: no frenar el tiempo, llevarlo bien." },
    { id: "A3", n: "«De mujer» ya fue", d: "Pelo, barba, gimnasio, perfume: la cara es lo único que quedó afuera." },
    { id: "A4", n: "La cámara no perdona", d: "Videollamadas, fotos, el espejo del ascensor: cuidarse es recuperar el control." },
    { id: "A5", n: "Coreano, ahora para hombres", d: "Todos hablan de la cosmética coreana: la elegimos y la hicimos simple." },
    { id: "A6", n: "Producto héroe", d: "Un SKU, qué hace en una línea y cómo se usa. Va a su ficha." }
  ],

  anuncios: [
    { id: "V01", tipo: "Video", ang: "A1", dest: "Combo", estado: "borrador",
      textos: ["Limpiás. Exfoliás. Hidratás. 3 minutos a la mañana y 3 a la noche. Eso es todo. Rutinas de cuidado coreanas, pensadas para hombres que no tienen tiempo para rutinas.", "Nadie te explicó por dónde empezar. Acá está: 3 pasos, 3 productos, 3 minutos. Sin tecnicismos y sin estantes llenos de frascos.", "Lo bueno de una rutina corta es que se sostiene. 3 pasos coreanos para cuidar la piel todos los días."],
      titulares: ["Tu rutina en 3 minutos", "3 pasos. Listo.", "Empezá por acá"] },
    { id: "V02", tipo: "Video", ang: "A6", dest: "Ficha", estado: "falta SKU",
      textos: ["Si vas a usar un solo producto, que sea este. [Nombre] hidrata en un paso [y lo que el cliente confirme]. Hecho en Corea.", "[Nombre]: una crema, un minuto, todas las noches. Fórmula coreana, explicada en criollo.", "Paso 03 de la rutina: hidratar. [Beneficio confirmado por el cliente.]"],
      titulares: ["Un paso. Un minuto.", "Hidratación coreana", "El primer paso es el último"] },
    { id: "V03", tipo: "Video", ang: "A3", dest: "Combo", estado: "borrador",
      textos: ["Te cortás el pelo cada tres semanas. Entrenás. Elegís el perfume. ¿Y la cara? Decir que cuidarse es «de mujer» ya fue.", "Un hombre seguro de sí mismo no pide permiso para cuidarse. Rutinas de cuidado coreanas para hombres, en 3 pasos.", "La barba la cuidás. El pelo lo cuidás. La piel de abajo también merece 3 minutos."],
      titulares: ["No pide permiso", "Cuidarse no tiene género", "3 minutos para vos"] },
    { id: "E01", tipo: "Estático", ang: "A1", dest: "Combo", estado: "borrador",
      textos: ["01 Limpia. 02 Exfolia. 03 Hidrata. La rutina completa, con productos coreanos seleccionados para hombres.", "Una rutina que se entiende es una rutina que se sostiene. 3 pasos, 3 productos, en una sola compra.", "Armamos la rutina por vos. Vos solo tenés que usarla."],
      titulares: ["La rutina completa", "3 pasos, 1 compra", "Empezá hoy"] },
    { id: "E02", tipo: "Estático", ang: "A6", dest: "Ficha", estado: "falta SKU",
      textos: ["[Nombre]. [Qué hace en una línea.] Cómo se usa: [una línea]. Así de simple.", "Cosmética coreana seleccionada, explicada en castellano. [Nombre]: [beneficio].", "No es un catálogo infinito. Es el producto justo para el paso [n] de tu rutina."],
      titulares: ["[Nombre]", "Paso [n]: [acción]", "Hecho en Corea"] },
    { id: "E03", tipo: "Estático", ang: "A2", dest: "Combo", estado: "borrador",
      textos: ["Que los años te queden bien. Rutinas de cuidado coreanas para hombres, en 3 pasos y 3 minutos.", "El tiempo pasa para todos. Para algunos, pasa mejor.", "No se trata de parecer más joven. Se trata de llevar bien los años, sean los que sean."],
      titulares: ["Que los años te queden bien", "Pasa mejor", "3 pasos, 3 minutos"] }
  ],

  formatos: ["Tarjetas de pasos", "Producto héroe", "Frase tipográfica", "Retrato + producto"],
  // matriz[ángulo][formato] = [id, descripción]
  matriz: [
    [["E01", "01·02·03 con los 3 productos"], ["E07", "Combo con «3 min» grande"], ["E13", "«3 pasos. 3 minutos. Listo.»"], ["E19", "Hombre en el baño, toalla al hombro"]],
    [["E02", "3 pasos sobre azul oscuro"], ["E08", "Producto + concepto"], ["E03", "«Que los años te queden bien.»"], ["E20", "Retrato de un hombre de 45 a 50, seguro"]],
    [["E04", "Pelo ✓ Barba ✓ Gimnasio ✓ Cara __"], ["E09", "Producto + «no pide permiso»"], ["E14", "«Un hombre seguro de sí mismo no pide permiso…»"], ["E21", "Hombre con barba aplicando la crema"]],
    [["E05", "Videollamada + 3 pasos"], ["E10", "Producto junto a la laptop"], ["E15", "«Hoy nos vemos más que nunca.»"], ["E22", "Retrato en pantalla de videollamada"]],
    [["E06", "Pasos con caracteres coreanos"], ["E11", "Producto + 남성 피부 (piel masculina)"], ["E16", "«Todos hablan de la cosmética coreana…»"], ["E23", "Retrato + caracteres coreanos"]],
    [["E12", "Un producto con su paso"], ["E02*", "Producto + beneficio (lanzamiento)"], ["E17", "«Un producto. Un minuto.»"], ["E24", "Mano con el producto real"]]
  ],
  lanzamientoIds: ["E01", "E02*", "E03"],

  videos: [
    { id: "V01", ang: "A1", lanz: true, g: "Cronómetro en el celular sobre la mesada: 03:00", d: "Hace los 3 pasos en tiempo real, con las tarjetas 01·02·03 en pantalla. Termina y sobró tiempo.", c: "«3 pasos. 3 minutos.» + logo", estado: "guion" },
    { id: "V02", ang: "A6", lanz: true, g: "Primer plano del producto real sobre crema; una mano lo agarra", d: "Textura, aplicación y cómo se absorbe, con el beneficio en una línea.", c: "«Paso 03: Hidrata.» + precio", estado: "falta SKU" },
    { id: "V03", ang: "A3", lanz: true, g: "Montaje: corte de pelo, barba, gimnasio, perfume ✓ ✓ ✓ ✓. Llega a la cara: «__»", d: "Se pone la crema sin vueltas. Gesto de «¿y qué?».", c: "«Un hombre seguro de sí mismo no pide permiso para cuidarse.»", estado: "guion" },
    { id: "V04", ang: "A4", lanz: false, g: "Aviso en la laptop: «Reunión en 5 min» (sin ícono de app ni punto rojo)", d: "Rutina rápida antes de conectarse; entra a la llamada tranquilo.", c: "«Te ves más que nunca. Cuidate.»", estado: "guion" },
    { id: "V05", ang: "A2", lanz: false, g: "Un hombre de 50 se cruza con su reflejo en una vidriera y se gusta", d: "Su rutina de la mañana, con calma.", c: "«Que los años te queden bien.»", estado: "guion" },
    { id: "V06", ang: "A5", lanz: false, g: "Caracteres coreanos que se transforman en «para hombres»", d: "De Corea al baño porteño: los 3 productos y cómo se usan.", c: "«Cosmética coreana. Explicada en criollo.»", estado: "guion" }
  ],

  auditoria: [
    { p: "V01 · 3 minutos", r: "cumple", n: "El cronómetro es parte de la escena: sin interfaz de app real." },
    { p: "V02 · Hidratante", r: "condición", n: "«Se absorbe rápido», «no deja la cara brillosa» y «hecho en Corea», solo si el cliente lo confirma. El precio tiene que coincidir con la tienda." },
    { p: "V03 · «De mujer» ya fue", r: "cumple", n: "Habla de hábitos, no de atributos protegidos. Los ✓, como gráfica." },
    { p: "V04 · La cámara", r: "condición", n: "El aviso de reunión, dentro de la escena: sin ícono de Zoom o Meet ni punto rojo." },
    { p: "E02 · Producto + beneficio", r: "cambiado", n: "«Seleccionado en Corea» pasó a «Cosmética coreana seleccionada»." },
    { p: "E03 · Frase", r: "cambiado", n: "«Verte bien con los años que tenés» le adjudicaba una edad al que mira: pasó a «llevar bien los años, sean los que sean»." },
    { p: "E15 · «Te ves más que nunca»", r: "riesgo bajo", n: "Si Meta lo restringe: «Hoy nos vemos más que nunca»." },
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
      "El brandbook todavía dice «Dermiko» en varias páginas (2, 4, 5, 11, 12, 14, 19, 23, 34) y describe el logo viejo.",
      "El packaging con marca Urskin es aspiracional: se venden Dr. Geo y SCINIC con su envase.",
      "«5 años menos en la cara» no va en anuncios.",
      "Los 6 SKU son 5 hidratantes todo en uno y 1 bálsamo labial: no hay limpiador ni exfoliante. Hay que repensar «01 Limpia · 02 Exfolia · 03 Hidrata» en la tienda y en los anuncios."
    ]
  }
};
