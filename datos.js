/*  DATOS DE LA GUÍA: este es el único archivo que necesitas editar.
    - Campo vacío ("") = la página muestra "por confirmar" o "por documentar".
    - Rutas de archivos relativas: "img/pieza2.jpg", "audio/pieza2.mp3".
    - Imágenes: JPG, PNG o WebP. Audio: MP3 o WAV (no M4A).
    - "punto": posición del número sobre la foto, en % [desde la izquierda, desde arriba].
    - "zona": partes de la foto que se iluminan al tocar el punto, en %.
      Óvalo: [centroX, centroY, anchoRadio, altoRadio]. Forma libre: [[x,y],[x,y],[x,y]...].
      Si no la pones, se ilumina un óvalo alrededor del punto.
    - "collage": true si imagenProceso es un collage con sus propios títulos (no se le ponen franjas).
      Con collage puedes usar "etapasNombres", "marcas" (números sobre el collage, en %),
      "collageProporcion" (ancho/alto) y "fotoEncuadre" (qué parte de la foto se ve en la cortinilla).
    - "fotoAncha": true si la foto es horizontal o cuadrada (se muestra más grande en el paso 2).
    - "fotoHoy": foto distinta para el lado Hoy de la cortinilla (opcional).
    - "extras": datos adicionales de la ficha, ["Año: 2026", ...].
    - "sentido": bloque Por qué se hizo del paso 2: { titulo, items: [{ titulo, texto }], fuentes: [{ texto, url }] }.
    - "color" y "acento": colores tomados del mural; pintan el edificio de la pieza en el mapa.
    - "paleta": tres colores claros del mural para los pasos 2 y 3.
    - "tarjeta": opciones del paso 4 y de la tarjeta de recuerdo: foto principal, encuadre [x, y] en %,
      mensajes, elementos (n nombre, foto, p centro del detalle en %, z ancho del detalle en %) y colores.
    - "muro": recorte vertical 4:5 del mural que se pinta sobre el edificio en el mapa.
    - "mapa": posición en el mapa esquemático, [columna 0-9, fila 0-8]. Deja al menos 3 casillas entre piezas.
    - No escribas comillas dobles dentro de un texto: lo cortan. Tampoco uses comillas angulares.
*/
window.GUIA = {
  enlace: "https://claude.ai/artifact/Vce1jDo1DNZDhzDM4MjMZZ",   // enlace de la guía (botón Compartir)

  piezas: [
    {
      codigo: "G-01",
      tarjeta: {
        foto: "img/pieza1.jpg", encuadre: [50, 58],
        mensajes: [
          "El humor también es una forma de decir la verdad.",
          "A quien nos hizo pensar no se le olvida.",
          "Un muro puede mantener viva a una persona."
        ],
        elementos: [
          { n: "Las gafas", foto: "img/pieza1.jpg", p: [48, 47], z: 64 },
          { n: "La sonrisa", foto: "img/pieza1.jpg", p: [48, 64], z: 46 },
          { n: "El cabello", foto: "img/pieza1.jpg", p: [45, 18], z: 52 },
          { n: "Las letras amarillas", foto: "img/pieza1-detalle-a.jpg", p: [50, 50], z: 96 },
          { n: "La firma m.a.l.", foto: "img/pieza1.jpg", p: [54, 86], z: 38 }
        ],
        colores: [
          { n: "Azul cielo", c: "#2079fa" },
          { n: "Amarillo", c: "#e8cf33" },
          { n: "Rojo", c: "#d42020" },
          { n: "Ocre de la piel", c: "#c8946f" },
          { n: "Negro del cabello", c: "#22272b" }
        ]
      },
      color: "#1464a8", acento: "#ffd21f", muro: "img/muro1.jpg",
      paleta: ["#ffd21f", "#4aa8f0", "#ff6b5c"],
      titulo: "Jaime Garzón",
      descripcion: "Retrato de Jaime Garzón sobre un muro hastial, con rotulación amarilla que lo acompaña. Una lectura posible: la fachada se convierte en un monumento de memoria.",
      categoria: "Memoria y homenaje (por confirmar)",   // ej.: Político, Educativo, Memoria
      modalidad: "Mural",
      estado: "Bueno (por confirmar)",
      ubicacion: "",
      autoria: "",
      mapa: [0, 6],
      concepto: "Concepto de arte: retrato-monumento que humaniza la memoria",

      foto: "img/pieza1.jpg",
      fotoAlt: "Mural sobre un muro con remate triangular: retrato de Jaime Garzón, de cabello oscuro y rizado, gafas de marco grueso y sonrisa leve, sobre fondo azul, con camisa blanca de rayas, prenda roja y ornamentos amarillos; en la base se lee m.a.l. Delante hay un poste y alambres de una cerca.",
      fotoNota: "Imagen de ejemplo extraída de la maqueta. Autoría, ubicación y autorización de uso por confirmar.",

      imagenProceso: "img/pieza1-collage.jpg",
      collage: true,
      collageProporcion: "1 / 1",
      fotoEncuadre: "50% 32%",
      marcas: [[4, 30], [4, 57], [96, 13], [54, 57]],   // orden de la construcción: 1 boceto, 2 color, 3 detalle, 4 final
      procesoAlt: "Collage tipo fanzine en cuatro cuadros: el boceto en tiza sobre el muro, los bloques de color con andamio, el detalle de los ojos y las gafas a pincel, y el mural terminado.",
      procesoTipo: "Simulado",   // "Real", "Reconstrucción interpretativa" o "Simulado"
      procesoNota: "Collage ilustrativo, no es un registro de campo: las escenas y los textos que aparecen pintados en él pueden no coincidir con el mural real.",
      etapasNombres: ["Boceto y construcción", "Primeras capas", "El detalle", "El final y el legado"],
      etapas: [
        "La cuadrícula y la línea de tiza ubican el rostro y las proporciones en el muro.",
        "Bloques de color planos, con el azul como primer color, definen la paleta.",
        "Pinceles finos para los ojos y las gafas: ahí se decide la expresión.",
        "La frase, los remates y la firma cierran la obra."
      ],

      audio: "",
      audioDescripcion: "Sonido ambiente del lugar y testimonio (por grabar)",
      // Subtítulos: una línea por frase -> { segundo: 0, texto: "..." }
      subtitulos: [],
      transcripcion: "",

      cubiertas: [
        { titulo: "Punto focal y mirada", punto: [49.8, 42],
          zona: [[33, 47, 14, 7], [63, 46, 15, 7.5]],
          texto: "El marco grueso de las gafas traza un eje horizontal sobre los ojos y ordena el rostro a su alrededor. La mirada directa y la sonrisa contenida acercan la obra al espectador: el muro no observa desde lejos, **conversa** (imagen de demanda; Kress y van Leeuwen, 2021)." },
        { titulo: "Paleta y temperatura", punto: [8, 27],
          zona: [[48, 29, 22, 6], [[1,55],[8,53],[17,63],[22,68],[3,73]], [[90,29],[97,35],[97,53],[91,48]]],
          texto: "Piel cálida sobre un azul frío y saturado: el **contraste de temperatura** despega el rostro del fondo, y el cabello casi negro marca el mayor contraste de valor. El amarillo se repite en el ornamento y en las letras, como un hilo que une imagen y texto." },
        { titulo: "Voz tipográfica", punto: [8, 85],
          zona: [],   // vacío: la rotulación está fuera del encuadre, se muestran los detalles
          texto: "Rotulación caligráfica amarilla que flanquea el retrato como una leyenda. Tiene voz de mano propia, no de institución: nombra, fecha y cambia el tono de la sonrisa al **anclarla en la despedida** (Chandler, 2017).",
          nota: "La rotulación está a los lados del retrato, fuera de este encuadre. Ver los detalles.",
          detalles: [
            { src: "img/pieza1-detalle-a.jpg", alt: "Detalle de la rotulación amarilla a un lado del retrato" },
            { src: "img/pieza1-detalle-b.jpg", alt: "Detalle de la rotulación amarilla al otro lado del retrato" }
          ] },
        { titulo: "Estructura y jerarquía", punto: [62, 14],
          zona: [[[36,3],[85,12],[92,22],[93,40],[85,55],[80,62],[70,73],[55,78],[40,75],[25,66],[12,52],[3,40],[5,22],[13,9]]],
          texto: "Composición axial y vertical: la cabeza y el rostro ocupan los dos tercios superiores y el ornamento cierra abajo, como un busto de homenaje. La pendiente del techo copia la silueta del cabello y apunta al rostro: hay una sola jerarquía (saliencia; Kress y van Leeuwen, 2021)." },
        { titulo: "Arquitectura como marco", punto: [14, 9],
          zona: [[[0,0],[100,0],[100,18],[86,14],[36,4.5],[0,15]], [[17,45],[23,45],[24,100],[18,100]]],
          texto: "El muro hastial no es solo soporte: su remate enmarca la figura y le da **escala monumental** sin necesitar un marco pintado. La cerca y el poste que cruzan el rostro son ajenos a la obra; se documentan como contexto y se evitan en la imagen final del producto." },
        { titulo: "Firma y ornamento", punto: [55, 92],
          zona: [[[0,87],[20,89],[42,82],[60,82],[80,88],[95,85],[100,92],[100,100],[0,100]]],
          texto: "El tag m.a.l. queda dentro del ornamento amarillo, azul y rojo de la base: la autoría funciona como **parte del diseño** y no como sello. El ornamento cierra el retrato como una insignia y abre una lectura de memoria y país (por confirmar con fuentes)." }
      ]
    },

    {
      codigo: "G-02",
      tarjeta: {
        foto: "img/pieza2-hoy.jpg", encuadre: [50, 12],
        mensajes: [
          "Los pueblos indígenas siguen aquí, en el centro de la ciudad.",
          "La vejez guarda la memoria de un pueblo.",
          "Una mirada también puede resistir."
        ],
        elementos: [
          { n: "La mirada", foto: "img/pieza2-hoy.jpg", p: [49, 28], z: 42 },
          { n: "La nariguera", foto: "img/pieza2-hoy.jpg", p: [41, 42], z: 24 },
          { n: "El manto", foto: "img/pieza2-hoy.jpg", p: [80, 30], z: 36 },
          { n: "Los collares", foto: "img/pieza2-hoy.jpg", p: [53, 82], z: 42 },
          { n: "Los diseños de mola", foto: "img/pieza2.jpg", p: [11, 54], z: 24 }
        ],
        colores: [
          { n: "Fucsia del manto", c: "#d92f6e" },
          { n: "Dorado", c: "#e2b84a" },
          { n: "Azul de la mola", c: "#3d689c" },
          { n: "Rojo de los collares", c: "#c8452f" },
          { n: "Negro del muro", c: "#17191b" }
        ]
      },
      color: "#b3125f", acento: "#ffc02e", muro: "img/muro2.jpg",
      paleta: ["#ff6aae", "#ffc02e", "#8aa6ff"],
      titulo: "Resistencia Kuna Tule",
      descripcion: "El rostro de una mujer mayor, con nariguera y manto fucsia, sale al paso en la Calle del Embudo. La rodean diseños que evocan las molas del pueblo Kuna Tule. La obra devuelve presencia y dignidad a los pueblos indígenas en pleno centro de la ciudad.",
      categoria: "Identidad y resistencia indígena",
      modalidad: "Mural: retrato hiperrealista y fondo geométrico",
      estado: "Con desgaste visible en las fotos",
      ubicacion: "Calle del Embudo, La Candelaria (Calle 12B # 2-98, aprox.)",
      autoria: "Carlos Trilleras",
      extras: ["También difundida como Mujer Wayúu", "Año: 2014 (mayo)", "Técnica: aerosol, acrílico o vinilo y pincel"],
      mapa: [1, 2],
      concepto: "Concepto de arte: un rostro que vuelve retablo la calle",

      foto: "img/pieza2.jpg",
      fotoAncha: true,
      fotoAlt: "Fachada baja de fondo negro sobre una calle empedrada: retrato de una mujer mayor de piel morena, con arrugas marcadas, nariguera dorada, manto fucsia con franjas amarillas y collares rojos y naranjas. Mira hacia arriba y a un lado. Alrededor, figuras geométricas azules y fucsias; a la izquierda, una ventana enrejada con mochilas y tejidos, y la firma Trilleras.",
      fotoNota: "Fotos aportadas por el investigador; crédito y autorización de uso por confirmar.",
      fotoHoy: "img/pieza2-hoy.jpg",

      imagenProceso: "img/pieza2-collage.jpg",
      collage: true,
      collageProporcion: "1200 / 1418",
      fotoEncuadre: "50% 50%",
      marcas: [],
      procesoAlt: "Collage tipo fanzine en cuatro cuadros: el rostro ya pintado sobre fondo negro con una franja blanca de base, el artista trabajando el manto fucsia, los diseños geométricos inspirados en la mola y el mural completo en la calle. En el centro, la mujer recortada.",
      procesoTipo: "Real en parte",
      procesoNota: "Los cuadros 1 y 2 son fotos reales de la ejecución; los cuadros 3 y 4 muestran la obra terminada. El collar cambia de color entre unas fotos y otras, así que pudo haber retoques posteriores (por confirmar con el autor).",
      etapasNombres: ["El rostro", "El manto", "La mola", "La calle"],
      etapas: [
        "Sobre negro se resuelve primero la piel. Una franja blanca prepara el lugar del manto.",
        "La base blanca deja que el fucsia y el amarillo lleguen a su máxima fuerza.",
        "Los diseños geométricos rodean el retrato y lo unen con toda la fachada.",
        "La obra queda entre ventana, zócalo y empedrado, expuesta al roce diario."
      ],

      audio: "",
      audioDescripcion: "Pasos en el empedrado, voces del callejón y una voz en lengua kuna, con permiso de la comunidad (por grabar)",
      subtitulos: [],
      transcripcion: "",

      cubiertas: [
        { titulo: "Punto focal y mirada", punto: [71.5, 20.5],
          zona: [[71.8, 19.5, 8, 4.4]],
          texto: "Los ojos tienen el brillo más alto del muro y por eso atrapan primero. Pero no se encuentran con los nuestros: miran **por encima de nosotros**, hacia algo que no vemos (imagen de oferta; Kress y van Leeuwen, 2021). Con el mentón levantado, nos deja en contrapicado: ella no pide atención, la impone." },
        { titulo: "Paleta y temperatura", punto: [63.5, 66],
          zona: [[[53.6,54.2],[54.3,40.6],[59.1,26],[64.1,11.5],[70,3.4],[75.5,4.7],[82.3,14.6],[87.3,28.1],[91.8,41.7],[92.7,50],[87.3,48.4],[84.5,42.7],[82.3,26],[78.2,11.5],[72.7,6.5],[67.7,11.5],[63.6,20.8],[59.1,37.5],[55.5,51]], [[61.5,53.5],[65,51],[67.5,59.5],[73,62.3],[79,58.5],[81.5,49],[84.3,50.5],[84,63],[79.5,71.5],[73,74],[66,71.5],[62,63]], [70.9, 28, 9, 17]],
          texto: "El negro del fondo **apaga la calle** y enciende todo lo demás. El fucsia del manto rodea una piel de tierras y ocres, y ese choque hace que el rostro parezca iluminado desde un costado. Los rojos y naranjas del collar devuelven el calor abajo; los azules lo enfrían alrededor para que nada compita con ella." },
        { titulo: "Voz gráfica y firma", punto: [5, 80],
          zona: [[4.2, 80.2, 5.2, 4.6], [[53,6.5],[61.5,6.5],[61.5,17],[58,20],[59.5,25],[57.5,30],[54.5,30],[54.3,20],[56.5,18],[56.5,10.5],[53,10.5]], [[86,51],[95.5,51],[95.5,70.5],[84,73],[83.8,62]], [[54,62.5],[61.3,62.5],[61.3,78.5],[54,79.5]], [[96,21],[100,21],[100,69],[96.5,69.5]]],
          texto: "Aquí no hay consigna: el que habla es el **tejido**. Los diseños recuerdan la mola, el textil kuna que se hace superponiendo y cortando telas; el muro repite esa lógica con contorno dentro de contorno. Es una escritura sin alfabeto. Abajo, la firma Trilleras queda pequeña y a un lado: el autor cede la voz." },
        { titulo: "Composición y jerarquía", punto: [80, 46],
          zona: [[[53.6,54.7],[54.3,40.6],[59.1,26],[64.1,11.5],[70,3.4],[75.5,4.7],[82.3,14.6],[87.3,28.1],[91.8,41.7],[92.7,50.2],[84.5,49],[84.1,66.7],[78.2,73.4],[69.1,73],[62.7,67.7],[61.4,58.3],[54.5,58.3]]],
          texto: "El manto dibuja un **triángulo**, la forma más estable, y la acerca a la imagen de un retablo. Sus franjas suben hasta la frente y bajan como flechas hacia el collar, así que el ojo da la vuelta y regresa siempre al rostro. Conviven dos lenguajes: volumen fotográfico adentro, plano geométrico afuera." },
        { titulo: "Arquitectura como marco", punto: [38.5, 40],
          zona: [[[23.8,0],[53,0],[53.8,72],[23.8,75.5]], [[0,86],[22.7,81.2],[54.5,79.7],[87.3,73],[100,69.3],[100,82],[77,90.5],[58,100],[0,100]]],
          texto: "En el callejón estrecho casi no hay distancia para mirar: el rostro aparece **de golpe**, a la altura de quien camina. El zócalo rojo le sirve de suelo y la curva de la calle conduce hacia ella. La ventana guarda mochilas y tejidos, y por un momento cuesta saber dónde termina la pintura y dónde empieza la tienda." },
        { titulo: "Símbolos y semiótica", punto: [68.3, 31.5],
          zona: [[68.3, 28.3, 3.6, 4], [73, 38, 7.2, 9], [73, 63, 11.8, 11.3], [11.8, 39.6, 11.8, 31]],
          texto: "La nariguera, el manto y los collares funcionan como **signos de pertenencia**: dicen quién es sin escribir su nombre. Las arrugas son huella directa del tiempo, un archivo de lo vivido. A la izquierda, una figura que parece un ave la acompaña desde el mundo de la mola. Elegir la vejez, y no un rostro publicitario, también es tomar posición." }
      ],

      sentido: {
        titulo: "Por qué se hizo y qué significa",
        items: [
          { titulo: "Hacer visible", texto: "En una ciudad que se piensa mestiza, los pueblos indígenas suelen quedar fuera del retrato. Trilleras les da el lugar que antes tenían próceres y santos: un muro entero en el centro histórico." },
          { titulo: "Honrar la edad", texto: "La protagonista es una mujer mayor. Su piel marcada no se corrige ni se suaviza, porque allí están el territorio, la tradición oral y la autoridad de quien recuerda." },
          { titulo: "Resistir en la calle", texto: "Camino al Chorro de Quevedo, que la tradición señala como origen de la ciudad, su presencia recuerda que aquí ya había historia. La pintura se desgasta y se raya, pero ella sigue mirando lejos." }
        ]
      }
    },

    {
      codigo: "G-03",
      tarjeta: {
        foto: "img/pieza3-hoy.jpg", encuadre: [50, 55],
        mensajes: [
          "Saber de dónde venimos también nos orienta.",
          "El modelo no está afuera: está aquí, en el sur.",
          "El cuerpo y la tierra son una sola cosa."
        ],
        elementos: [
          { n: "El rostro", foto: "img/pieza3-hoy.jpg", p: [24, 50], z: 42 },
          { n: "Las manos", foto: "img/pieza3-hoy.jpg", p: [68, 60], z: 52 },
          { n: "La estrella de cuentas", foto: "img/pieza3-hoy.jpg", p: [63, 45], z: 18 },
          { n: "La brújula", foto: "img/pieza3.jpg", p: [77, 70], z: 30 },
          { n: "El ave", foto: "img/pieza3.jpg", p: [9, 20], z: 17 }
        ],
        colores: [
          { n: "Naranja encendido", c: "#f0582c" },
          { n: "Turquesa", c: "#15bcd5" },
          { n: "Violeta", c: "#7a2b8f" },
          { n: "Magenta", c: "#d9267f" },
          { n: "Rosado de la casa", c: "#d9b5bb" }
        ]
      },
      color: "#c2410c", acento: "#56d9d0", muro: "img/muro3.jpg",
      paleta: ["#ff8a3d", "#3fd0c4", "#c98bff"],
      titulo: "Nuestro norte es el sur",
      descripcion: "Una figura de rasgos indígenas se extiende a lo largo de una casa de teja y piedra: empieza en ave, sigue en rostro y manos, se vuelve maíz y termina en brújula. Alrededor de esa brújula se lee la frase que da nombre provisional a esta ficha.",
      categoria: "Identidad y memoria ancestral (por confirmar)",
      modalidad: "Mural",
      estado: "Por confirmar en campo",
      ubicacion: "",
      autoria: "Guache (atribución por confirmar)",
      extras: ["Título tomado de la frase pintada, por confirmar", "Año: por confirmar", "Técnica visible: pintura por planos, aerosol y cuentas de colores"],
      mapa: [5, 0],
      concepto: "Concepto de arte: un cuerpo que es ave, maíz y brújula",

      foto: "img/pieza3.jpg",
      fotoAncha: true,
      fotoAlt: "Lámina de tres fotos. Arriba, el mural completo todavía en ejecución, sobre una casa rosada con teja de barro y zócalo de piedra: una figura acostada con cabeza de ave, rostro, manos abiertas, mazorcas y una brújula. Abajo a la izquierda, el rostro y las manos terminados. Abajo a la derecha, un artista con respirador pinta con aerosol la brújula, donde se lee la frase nuestro norte es el sur.",
      fotoNota: "Lámina armada con tres fotos del mural: vista general en ejecución y dos detalles. Crédito de las fotos y autorización de uso por confirmar.",
      fotoHoy: "img/pieza3-hoy.jpg",

      imagenProceso: "img/pieza3-collage.jpg",
      collage: true,
      collageProporcion: "1200 / 1418",
      fotoEncuadre: "35% 50%",
      marcas: [],
      procesoAlt: "Collage tipo fanzine: tres franjas muestran la misma figura en boceto a tinta, en mancha naranja y en planos de color; abajo, el artista con aerosol, el rostro terminado y dos recortes, una estrella de cuentas y la brújula.",
      procesoTipo: "Real",
      procesoNota: "Collage armado con fotos reales de la elaboración del mural, del boceto al detalle. Fecha y autoría de las fotos por confirmar.",
      etapasNombres: ["El boceto", "La mancha", "El color", "El detalle"],
      etapas: [
        "Tinta en libreta. La figura ya está acostada y la ventana aparece como un cuadro en el pecho.",
        "Todo se traza en un solo naranja: así se corrige la escala en el muro antes de decidir colores.",
        "Azules, verdes y violetas entran planos, sin sombras, y separan ave, cuerpo y maíz.",
        "El aerosol da luz y volumen. Aparecen el tocado, la frase y el broche de cuentas."
      ],

      audio: "",
      audioDescripcion: "Pasos sobre el andén, viento de los cerros y maíz al desgranarse (por grabar)",
      subtitulos: [],
      transcripcion: "",

      cubiertas: [
        { titulo: "Punto focal y mirada", punto: [28, 18.5],
          zona: [[28, 18.5, 6, 6.2], [12, 76.2, 10.5, 11]],
          texto: "El rostro está acostado, y eso cambia todo: para encontrar sus ojos hay que **inclinar la cabeza**. Ese gesto pequeño ya es una forma de saludo. La mirada es directa (imagen de demanda; Kress y van Leeuwen, 2021), pero serena; no vigila la calle, la acompaña desde el descanso." },
        { titulo: "Paleta y temperatura", punto: [40, 88],
          zona: [[[0,50.4],[49.5,50.4],[49.5,100],[0,100]]],
          texto: "La piel no imita la piel: es **naranja encendido** con sombras azules y violetas, como si guardara brasas. El primer trazo naranja del proceso sobrevive ahí. Turquesas y verdes enfrían el tocado y el cuerpo, y el rosado de la casa deja respirar tanta saturación sin apagarla." },
        { titulo: "Voz tipográfica", punto: [68, 62],
          zona: [[[65.5,52],[70.5,50.5],[70.2,74],[66.3,74]], [[71.5,85],[85,92],[91,82.5],[96,82.5],[96,100],[85,100],[72,90.5]]],
          texto: "La letra es manuscrita, violeta y curva: no encabeza, **gira**. Para leer la frase, nuestro norte es el sur, hay que rodear la brújula, y el cuerpo entiende la frase antes que la cabeza. Sin mayúsculas ni bloque de consigna, suena a algo dicho entre vecinos." },
        { titulo: "Composición y jerarquía", punto: [65, 20],
          zona: [[[1.6,19.3],[8.8,17.7],[21.6,13.2],[41.7,11.6],[60.9,11.6],[80.1,14.8],[90.5,16.1],[95.8,24.1],[90.5,30.9],[76.9,30.9],[56.1,29.7],[34.5,28.9],[10.4,27.3],[7.2,24.1]]],
          texto: "Es un monumento **acostado**. Frente a la estatua vertical del prócer, esta figura toma la horizontal de la calle y se lee caminando, como una frase: ave, rostro, manos, maíz, brújula. La simetría a lo largo del eje la vuelve casi un tejido, y las dos puntas le dan dirección, como una flecha." },
        { titulo: "Arquitectura como marco", punto: [50.5, 19],
          zona: [[[45.4,13.6],[55.4,13.6],[55.4,24.8],[45.4,24.8]], [[24,4.8],[52,0.3],[100,11.6],[100,15],[77,9],[52,4.2],[24.8,7.7]], [[0,28.5],[100,32],[100,38],[80,38.6],[0,34]]],
          texto: "La ventana no estorba: es el **corazón**. Desde el boceto ocupa el centro del pecho, dentro de un rombo, y la reja se vuelve parte del cuerpo. El alero de teja sigue la curva de la figura y el zócalo de piedra le sirve de tierra. La casa antigua no soporta la obra: la completa." },
        { titulo: "Símbolos y semiótica", punto: [31.5, 72.8],
          zona: [[31.5, 72.8, 3.2, 3.2], [37.2, 62, 11, 8.5], [34, 85, 14, 9], [6, 19.5, 4.6, 5], [72, 15.3, 8.8, 2.8], [70.5, 26, 8, 2.8], [88, 22.4, 5.4, 6.4], [80.1, 71, 11.5, 20.3]],
          texto: "Las palmas abiertas **ofrecen**, no piden. El ave nombra el vuelo; el maíz, el alimento y el origen; la brújula, el rumbo. Entre las manos hay una estrella de cuentas reales, pegada al muro: un pequeño objeto artesanal que saca al mural de la pura imagen. Unidos dicen que saber de dónde se viene también orienta (lectura propuesta)." }
      ],

      sentido: {
        titulo: "Qué significa",
        items: [
          { titulo: "Invertir el mapa", texto: "Nuestro norte es el sur recuerda al artista uruguayo Joaquín Torres García, que dibujó América del Sur al revés para proponer que miráramos desde aquí. El mural lleva esa idea a una esquina: el modelo no está afuera." },
          { titulo: "Volver a la raíz", texto: "Ave, maíz y tocado hacen del cuerpo un territorio. El rostro indígena no aparece como pasado ni adorno: ocupa todo el muro y mira de frente a quien pasa hoy." },
          { titulo: "Habitar la casa", texto: "Pintar esta figura sobre una casa de teja y piedra pone a conversar dos patrimonios: el que suele protegerse y el que suele borrarse. Ninguno tapa al otro." }
        ],
        fuentes: [
          { texto: "Sitio web de Guache, para verificar título, año y autoría", url: "https://www.guache.co/entradas/" }
        ]
      }
    },

    {
      codigo: "G-04",
      tarjeta: {
        foto: "img/pieza4.jpg", encuadre: [50, 45],
        mensajes: [
          "El dolor pesa menos cuando otros lo sostienen.",
          "Sanar es una tarea de todos.",
          "Escuchar a las víctimas también es cuidar."
        ],
        elementos: [
          { n: "El rostro cubierto", foto: "img/pieza4.jpg", p: [53, 33], z: 22 },
          { n: "El abrazo", foto: "img/pieza4.jpg", p: [52, 42], z: 38 },
          { n: "La palabra Sanaremos", foto: "img/pieza4.jpg", p: [24, 74], z: 36 },
          { n: "Las alas", foto: "img/pieza4.jpg", p: [23, 39], z: 25 },
          { n: "El hilo de agua", foto: "img/pieza4.jpg", p: [60, 60], z: 22 }
        ],
        colores: [
          { n: "Turquesa", c: "#1392a9" },
          { n: "Fucsia", c: "#f0417a" },
          { n: "Naranja", c: "#ff8a3a" },
          { n: "Amarillo", c: "#ecd23e" },
          { n: "Lavanda", c: "#a48fd6" }
        ]
      },
      color: "#0b767c", acento: "#ffe14a", muro: "img/muro4.jpg",
      paleta: ["#35d3d0", "#ff74b1", "#ffb02e"],
      titulo: "Cuidar el dolor / Sanaremos",
      descripcion: "Un abrazo colectivo rodeado de hojas y alas convierte el paso diario por el centro en un lugar de memoria. Inspirado en Cuando los pájaros no cantaban, el tomo testimonial de la Comisión de la Verdad, propone que reconciliarse no es olvidar, sino sostener juntos las heridas.",
      categoria: "Memoria del conflicto armado",
      modalidad: "Mural con lettering de gran formato",
      estado: "Por confirmar en campo",
      ubicacion: "Entorno de Espacio Odeón, Av. Jiménez, La Candelaria",
      autoria: "Nats Garu, Jiménez y Leela",
      extras: ["Año: 2023 (firmado en el muro)", "Técnica: aerosol y pintura acrílica o vinílica", "Alianza: Atempo! y Espacio Odeón", "En el muro también: Aletea y Heinrich Böll Stiftung"],
      mapa: [9, 2],
      concepto: "Concepto de arte: el dolor se vuelve agua cuando otros lo sostienen",

      foto: "img/pieza4.jpg",
      fotoAncha: true,
      fotoAlt: "Mural turquesa sobre un muro con paneles en relieve, frente a una fuente. En el centro, tres figuras abrazadas: la del medio se cubre el rostro y las otras dos llevan tocados de hojas magenta. Arriba se lee Cuidar el dolor en amarillo; abajo, Sanaremos en letras enormes de fucsia a naranja. A los lados, alas lavanda. Una niña juega con el agua de la fuente, con el rostro difuminado.",
      fotoNota: "Foto publicada por los artistas en redes; crédito y autorización de uso por confirmar. Se difuminó el rostro de una menor de edad.",

      imagenProceso: "img/pieza4-collage.jpg",
      collage: true,
      collageProporcion: "1200 / 1418",
      fotoEncuadre: "50% 50%",
      marcas: [],
      procesoAlt: "Collage tipo fanzine en cuatro cuadros: las alas con textura de huella, el abrazo de las tres figuras, las letras de Sanaremos y la mano por la que corren hilos de agua. En el centro, un brazo recortado y la letra S.",
      procesoTipo: "Reconstrucción interpretativa",
      procesoNota: "Collage armado con fotos reales de la obra terminada, no de su ejecución. El orden se propone por la superposición visible de la pintura (las letras tapan las alas y el torso; una mano y los hilos pasan sobre las letras) y está por confirmar con los artistas.",
      etapasNombres: ["Las huellas", "El abrazo", "La palabra", "El hilo"],
      etapas: [
        "El turquesa cubre el muro y sobre él se repite el motivo de alas, al parecer con plantilla.",
        "Las tres figuras ocupan el eje. La luz cambia de rosa a verde sobre la piel.",
        "Sanaremos se pinta encima, con degradado, filete claro y sombra oscura.",
        "Una mano se asoma sobre las letras y los hilos de agua cosen figura y palabra."
      ],

      audio: "",
      audioDescripcion: "Agua de la fuente, pasos del centro y lectura de un testimonio (por grabar)",
      subtitulos: [],
      transcripcion: "",

      cubiertas: [
        { titulo: "Punto focal y mirada", punto: [53, 39.5],
          zona: [[53, 33.6, 5.8, 8], [46.8, 25.4, 4.2, 5], [61.5, 38.6, 4.4, 5.6]],
          texto: "El centro del muro es un rostro que **no se deja ver**. En un retrato buscamos los ojos; aquí encontramos una mano, y esa negación concentra toda la atención. Las otras dos llevan la mirada cubierta por hojas: nadie nos observa ni nos pide lástima. La dirección cuida a la figura en lugar de exhibir su dolor." },
        { titulo: "Paleta y temperatura", punto: [18, 80],
          zona: [[53.5, 57.6, 8.2, 11.5], [[7.5,78],[11,72],[10.6,64],[15.7,60],[25.5,59],[29.8,61.8],[30.5,66.5],[44.5,69],[73,69],[75.5,66.5],[75.5,60.3],[80.5,59.5],[88.5,60.8],[89.5,67],[91,74.5],[90.5,82.5],[84,86.6],[70.5,86.5],[37.5,89],[16,91.3],[7.8,87.5]]],
          texto: "Turquesa frío en casi todo el muro y, abajo, fucsia que arde hasta el naranja: el **contraste de temperatura** es el argumento. El frío da calma para mirar una herida; el calor empuja hacia adelante. La piel mezcla los dos mundos, con luces rosa y sombras verdes, porque el cuerpo es donde el duelo y la cura se encuentran." },
        { titulo: "Voz tipográfica", punto: [8.5, 25],
          zona: [[[6.5,19],[34.5,21.5],[34.5,31],[6.5,32]], [[63.5,25],[87.5,27],[87.5,38],[63.5,33.5]], [[1.8,49.5],[27.5,50.5],[27.5,53],[1.8,52.8]], [[7.5,78],[11,72],[10.6,64],[15.7,60],[25.5,59],[29.8,61.8],[30.5,66.5],[44.5,69],[73,69],[75.5,66.5],[75.5,60.3],[80.5,59.5],[88.5,60.8],[89.5,67],[91,74.5],[90.5,82.5],[84,86.6],[70.5,86.5],[37.5,89],[16,91.3],[7.8,87.5]]],
          texto: "Tres letras, **tres volúmenes de voz**. Cuidar el dolor está rasgada, como escrita con la mano temblando. Cuando los pájaros no cantaban casi se pierde en el fondo: es un susurro que nombra la fuente (anclaje; Chandler, 2017). Sanaremos canta: curvas amplias, filete claro y sombra firme. Y está en plural: la promesa es de todos." },
        { titulo: "Composición y jerarquía", punto: [53.5, 62],
          zona: [[[39.5,14.5],[48,11.5],[56,20.5],[60.5,25.5],[66,28.5],[69.5,39],[72,52.5],[67,64.5],[65,69],[53,71.5],[40,67.5],[36.5,60.5],[36.8,49],[38,32],[38.3,21]]],
          texto: "Es un eje vertical sobre una base ancha: el abrazo es la **columna** y Sanaremos, el cimiento. El ojo entra por la frase amarilla, baja por los brazos entrelazados y cae en la palabra más grande. Ese recorrido es el mensaje: primero cuidar, después sanar. Las alas iguales a cada lado dan la quietud de un altar." },
        { titulo: "Arquitectura como marco", punto: [82, 92],
          zona: [[[1,1.8],[90.3,15.5],[90.3,26.5],[1,16]], [[0,97],[43,92],[100,89],[100,94],[58,100],[0,100]]],
          texto: "Los paneles hundidos del muro funcionan como **viñetas**: separan frases y ordenan la lectura, y las figuras los cruzan porque el abrazo no cabe en una casilla. Abajo, la fuente real refleja las letras y prolonga el agua pintada. El mural no termina en la pared: baja hasta el lugar donde la gente se detiene." },
        { titulo: "Símbolos y semiótica", punto: [77, 43],
          zona: [[23, 39.2, 11, 8.8], [76.2, 42.6, 8.4, 8.4], [48, 17.2, 8.2, 5.2], [[52.5,31],[58,31],[61.5,52],[63.5,61],[63,88],[57.5,88.5],[59.5,70],[51.5,70],[52,53]]],
          texto: "Las alas están hechas de trazos que recuerdan **huellas dactilares**: cada ave parece una persona, y juntas responden al silencio del título. El hilo de agua nace en el rostro, pasa de mano en mano y llega a la palabra: el llanto compartido se vuelve cauce. Las hojas coronan los cuerpos y los unen al territorio, también herido (lectura propuesta)." }
      ],

      sentido: {
        titulo: "Por qué se hizo y qué significa",
        items: [
          { titulo: "Escuchar", texto: "La obra nace de una lectura colectiva de Cuando los pájaros no cantaban, el tomo del Informe Final de la Comisión de la Verdad que reúne testimonios del conflicto armado. Lleva esas voces de la biblioteca a la calle." },
          { titulo: "Cuidar", texto: "La frase pide algo antes de pasar la página: acompañar. Por eso la imagen no muestra violencia ni armas, sino un cuerpo que se quiebra y otros que lo sostienen." },
          { titulo: "Sanar", texto: "Sanaremos está en futuro y en plural. No dice que la herida cerró: propone una tarea común, a la vista de quienes cruzan el centro cada día." }
        ],
        fuentes: [
          { texto: "Radio Amiga Internacional, Candelaria entre muros", url: "https://www.radioamigainternacional.com/category/candelaria-entre-muros/page/4/" },
          { texto: "SCRD, Graffiti tours", url: "https://www.culturarecreacionydeporte.gov.co/es/eventos/graffiti-tours-en-espanol" },
          { texto: "Instagram, publicación de la obra", url: "https://www.instagram.com/p/Dd883scEcaM/" }
        ]
      }
    },

    {
      codigo: "G-05",
      tarjeta: {
        foto: "img/pieza5-hoy.jpg", encuadre: [50, 60],
        mensajes: [
          "El agua y el territorio valen más que el oro.",
          "Detrás de la máquina hay una mano que decide.",
          "El minero también es parte de la historia."
        ],
        elementos: [
          { n: "El jaguar", foto: "img/pieza5-hoy.jpg", p: [27, 60], z: 28 },
          { n: "La mano sobre el camión", foto: "img/pieza5-hoy.jpg", p: [50, 70], z: 24 },
          { n: "El minero", foto: "img/pieza5-hoy.jpg", p: [76, 62], z: 32 },
          { n: "La lámpara del casco", foto: "img/pieza5-hoy.jpg", p: [71, 38], z: 17 },
          { n: "El hombre rojo", foto: "img/pieza5-hoy.jpg", p: [56, 52], z: 18 }
        ],
        colores: [
          { n: "Rojo del muro", c: "#b8231c" },
          { n: "Amarillo del jaguar", c: "#d9b62c" },
          { n: "Blanco", c: "#f1f1ee" },
          { n: "Negro", c: "#131413" },
          { n: "Rosado del zigzag", c: "#e08a80" }
        ]
      },
      color: "#b8231c", acento: "#ffd21f", muro: "img/muro5.jpg",
      paleta: ["#ff6a59", "#ffd21f", "#f2f2f2"],
      titulo: "Este territorio es nuestro",
      descripcion: "Un jaguar, un camión minero bajo una mano enorme y el rostro de un minero ocupan un muro de la Calle 26 con la fuerza de un cartel político. La obra enfrenta a quienes habitan y cuidan el territorio con quienes lo explotan.",
      categoria: "Protesta social y ambiental",
      modalidad: "Mural con estética de cartel y esténcil",
      estado: "Por confirmar en campo",
      ubicacion: "Av. El Dorado (Calle 26), entre Carreras 20A y 23",
      autoria: "Toxicómano Callejero y Bogotá Street Art (Guache), con artistas invitados",
      extras: ["Año: 2013", "También registrado como Jaguar, camión, minero", "Cerca de la estación Centro Memoria de TransMilenio"],
      mapa: [5, 3],
      concepto: "Concepto de arte: un cartel político del tamaño de una avenida",

      foto: "img/pieza5.jpg",
      fotoAncha: true,
      fotoAlt: "Lámina de dos fotos. Arriba, muro rojo con un jaguar amarillo a la izquierda; en el centro, un hombre rojo de ojos blancos extiende la mano sobre un camión minero; a la derecha, un minero en blanco y negro con casco y lámpara. Abajo, el mismo muro en perspectiva, que continúa con símbolos de riesgo biológico, un animal con colmillos, un esqueleto animal y los cerros al fondo.",
      fotoNota: "Lámina armada con dos fotos de la obra terminada. Créditos y autorización de uso por confirmar.",
      fotoHoy: "img/pieza5-hoy.jpg",

      imagenProceso: "img/pieza5-collage.jpg",
      collage: true,
      collageProporcion: "1200 / 1418",
      fotoEncuadre: "44% 50%",
      marcas: [],
      procesoAlt: "Collage tipo fanzine en cuatro cuadros: andamio frente al fondo rojo con el jaguar, el minero en blanco y negro sobre base blanca, la mano sobre el camión minero y el muro completo en la Calle 26. Al lado, el jaguar recortado.",
      procesoTipo: "Real en parte",
      procesoNota: "Los cuadros 1 y 2 salen de una foto real de la ejecución, con marca de agua que parece decir Carlos Lema; los cuadros 3 y 4 muestran la obra terminada. No se usaron escenas generadas con inteligencia artificial.",
      etapasNombres: ["El fondo", "Blanco y negro", "El conflicto", "El corredor"],
      etapas: [
        "El rojo plano cubre la fachada y el jaguar aparece ya recortado con un borde blanco.",
        "El minero se resuelve solo con mancha negra: la base blanca hace de luz.",
        "Entre los dos se suman el hombre rojo, el camión y las flechas que empujan la lectura.",
        "Amarillos, naranjas y animales extienden la historia a lo largo de la avenida."
      ],

      audio: "",
      audioDescripcion: "Buses de la Calle 26, un motor pesado que crece y, al final, solo agua (por grabar)",
      subtitulos: [],
      transcripcion: "",

      cubiertas: [
        { titulo: "Punto focal y mirada", punto: [31.5, 39.5],
          zona: [[31.5, 34.5, 6.8, 3.2], [56.7, 30.7, 4.6, 2.8], [78, 40.5, 7.6, 3.6]],
          texto: "Hay **tres miradas** y cada una hace un trabajo. El jaguar mira de lado, hacia el conflicto, y nos lleva con él. El hombre rojo clava unos ojos blancos sin párpado: es la amenaza. El minero nos mira de frente (imagen de demanda; Kress y van Leeuwen, 2021), cansado, y ahí la lectura se detiene: ya no hay cómo pasar de largo." },
        { titulo: "Paleta y temperatura", punto: [14, 49],
          zona: [[[0,41],[5.8,31.7],[13.8,24.7],[14.2,19.1],[17.9,17.7],[22.5,17.9],[32.5,20],[36.7,17.2],[37.9,30.7],[38.8,39.1],[37.1,49.3],[33.3,53.8],[27.1,53.1],[25,59.1],[0,57.7]], [77.5, 37.2, 15.8, 18.5], [[45.4,77.7],[56.7,79.1],[55,84.3],[50.8,85.7]]],
          texto: "**Cuatro tintas** de cartel: rojo, amarillo, negro y blanco. El rojo es alarma y también cartel político; el amarillo, lejos de alegrar, avisa peligro. Al minero se le niega el color: queda en blanco y negro, como foto de prensa o cara con carbón. Tan pocas tintas permiten entender el muro en segundos, desde un bus." },
        { titulo: "Voz tipográfica", punto: [8.5, 21],
          zona: [[[41.6,28.5],[51.5,28.5],[51.5,33.6],[41.6,33.6]], [[5.4,23],[11.7,23],[11.7,26],[5.4,26]], [[58.3,41.5],[63,41.5],[63,45],[58.3,45]]],
          texto: "Aquí la imagen **grita** y la letra firma. El texto es un sello diminuto, en mayúsculas apretadas, donde se alcanza a leer: vale más. Por el contexto, quizá diga: El agua vale más que el oro (por confirmar en campo). Las flechas y la estrella vienen de la gráfica popular y de la señal vial: no adornan, empujan hacia la derecha." },
        { titulo: "Composición y jerarquía", punto: [30, 88],
          zona: [[[0,62.8],[11.7,64.2],[27.1,68.4],[27.5,74.5],[36.7,74.5],[46.7,76.4],[57.5,79.1],[73.3,81],[73.8,93.1],[50,94.8],[15,97.8],[0,97.8]]],
          texto: "El muro se lee como una **secuencia de cine**: jaguar, mano, camión, minero, huesos. Dos gigantes cierran los costados y dejan el conflicto en el medio, más pequeño, como algo atrapado. Las líneas rosadas en zigzag suben y bajan detrás, parecidas a una montaña cortada o a una mina a cielo abierto, y dan ritmo al avance." },
        { titulo: "Arquitectura como marco", punto: [51.7, 14],
          zona: [[[29.2,0],[45,0],[62.5,10.2],[62.5,18.6],[47.5,21],[45,12.6],[29.6,14]], [[0,57.7],[100,55.9],[100,61.6],[0,61.6]], [[50,100],[54.2,96.8],[100,91.2],[100,100]]],
          texto: "Es un muro de avenida, no de callejón: se mira **en movimiento**. Por eso las figuras son enormes y los contornos, gruesos. Los quiebres del techo separan las escenas y la cerca del lote cae justo delante, como si el territorio pintado también estuviera alambrado. Al fondo, los cerros recuerdan qué está en juego." },
        { titulo: "Símbolos y semiótica", punto: [49.6, 53],
          zona: [[49.6, 51.2, 10.5, 7.5], [52, 36.5, 11, 8.5], [71, 23.3, 5, 5.3], [60, 86.6, 7.8, 7], [70, 87, 4.4, 5.8]],
          texto: "La mano no conduce el camión, lo **agarra**: es una metáfora del poder que maneja la máquina sin ensuciarse. El jaguar es guardián del territorio; la lámpara del casco, la vida de quien baja a la mina. Más allá, el signo de riesgo biológico y los animales en hueso muestran el final posible: de ser vivo a fósil (lectura propuesta)." }
      ],

      sentido: {
        titulo: "Por qué se hizo y qué significa",
        items: [
          { titulo: "Una pelea por la tierra", texto: "Nace en los debates de 2012 y 2013 sobre la locomotora minera, la explotación de páramos y territorios indígenas y campesinos, y la defensa del agua. El colectivo la explicó como el choque entre grandes monopolios y comunidades locales." },
          { titulo: "El minero no es el enemigo", texto: "Su rostro ocupa el lugar más humano del muro. La crítica apunta a la mano que está detrás de la máquina, no a quien trabaja con ella. Esa distinción le da profundidad al mensaje." },
          { titulo: "Un año que cambió los muros", texto: "En 2013, el Decreto 75 empezó a regular y promover el grafiti responsable en Bogotá, tras la indignación por el asesinato del joven grafitero Diego Felipe Becerra en 2011. Este mural muestra esa tensión: un espacio apoyado por el Distrito que no renuncia a la protesta." }
        ],
        fuentes: [
          { texto: "Bogotá Distrito Grafiti, ficha de la obra", url: "https://www.bogotadistritografiti.gov.co/arte-en-concreto/grafitis/bogota-street-art-oscar-javier-gonzalez-sepulveda-2013-este-territorio-es" },
          { texto: "Semana, Grafitis icónicos de Bogotá", url: "https://www.semana.com/en-fotos-grafitis-iconicos-de-bogota/523675/" },
          { texto: "Street Art Cities", url: "https://streetartcities.com/markers/9533" },
          { texto: "Gama-Castro y León-Reyes (2015), Bogotá arte urbano o graffiti", url: "https://www.redalyc.org/articulo.oa?id=513554409011" }
        ]
      }
    },

    // ───── Pieza 6: completa los campos vacíos copiando la estructura de la pieza 1 ─────
    plantilla("G-06", 6, [5, 8])
  ]
};

/* Ficha vacía. Para completar una pieza, reemplaza su línea plantilla(...)
   por una copia del bloque { ... } de la pieza 1 con sus propios datos. */
function plantilla(codigo, n, mapa) {
  var nombres = ["Punto focal y mirada", "Paleta y temperatura", "Voz tipográfica",
                 "Estructura y jerarquía", "Arquitectura como marco", "Firma y ornamento"];
  var puntos = [[50, 40], [15, 25], [15, 75], [60, 10], [85, 60], [50, 90]];
  return {
    codigo: codigo, color: "#5c5e61", acento: "#ffd21f", muro: "", titulo: "Pieza " + n, descripcion: "", categoria: "", modalidad: "", estado: "",
    ubicacion: "", autoria: "", mapa: mapa, concepto: "",
    foto: "", fotoAlt: "", fotoNota: "",
    imagenProceso: "", procesoAlt: "", procesoTipo: "", procesoNota: "",
    etapas: ["", "", "", ""],
    audio: "", audioDescripcion: "", subtitulos: [], transcripcion: "",
    cubiertas: nombres.map(function (t, i) { return { titulo: t, punto: puntos[i], texto: "" }; })
  };
}
