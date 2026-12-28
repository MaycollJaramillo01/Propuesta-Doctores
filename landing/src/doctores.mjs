// Textos de cada propuesta. Los de la Dra. Maldonado, tal como los entregó Cluster Media.
const CIERRE_CONTENIDO = 'Queremos que las personas encuentren en sus redes un espacio de orientación, conocimiento y comprensión.';
const CONEXION = 'Ese es el tipo de conexión que queremos construir: una relación de confianza que comienza incluso antes de la primera consulta.';

export const ALEX = {
  pagina: 'alex-cardona',
  tema: 'alex',
  nombre: ['Dr. Alex', 'Cardona'],
  especialidad: 'Infectología',
  lema: 'Potenciando la visibilidad de su trayectoria médica',
  saludo: 'el Dr. Alex Cardona',
  retrato: {src: 'retrato-alex.webp', ancho: 578, alto: 438, alt: 'Retrato del Dr. Alex Cardona con bata blanca y corbata'},
  fondo: {src: 'bacterias.webp', ancho: 1400, alto: 1541},
  menu: [['Contenido', 'contenido'], ['Su voz', 'voz'], ['Tres horas', 'tres-horas'], ['Objetivos', 'objetivos']],
  vision: {
    imagen: {src: 'penicillium.webp', ancho: 1100, alto: 904, alt: 'Placa de cultivo de laboratorio con colonias y un hongo Penicillium'},
    destacado: 'Su formación internacional, su experiencia clínica y su participación en espacios científicos son el punto de partida para posicionarlo como referente en infectología entre pacientes, colegas y medios nacionales.',
    parrafos: [
      'Queremos que pacientes, colegas y medios encuentren en su voz la misma claridad y confianza que transmite en el consultorio.',
      'Desde Cluster Media queremos acompañarlo en este proceso, construyendo una marca personal alineada con su prestigio profesional, capaz de generar confianza, reconocimiento y nuevas oportunidades de crecimiento.',
    ],
  },
  descubrir: {
    titulo: 'Una presencia digital a la altura de su trayectoria',
    imagen: {src: 'coronavirus.webp', ancho: 1280, alto: 820, alt: 'Partículas del virus SARS-CoV-2 vistas al microscopio electrónico'},
    parrafos: [
      'Partiremos de las preguntas que escucha en consulta para explicar su especialidad con un lenguaje claro y accesible.',
      'Imaginemos que una persona que duda si necesita un antibiótico encuentra uno de sus videos, entiende lo que usted explica, comienza a seguirlo y, cuando decide buscar atención especializada, recuerda su nombre.',
    ],
    destacado: CONEXION,
  },
  contenido: {
    titulo: 'De informar a conectar',
    intro: 'Desarrollaremos contenidos que combinen el conocimiento científico con las dudas reales de las personas. Algunos ejemplos:',
    piezas: [
      ['¿En qué se diferencia un virus de una bacteria?', 'agar-sangre.webp'],
      ['¿Por qué los antibióticos no curan una gripe?', 'influenza.webp'],
      ['Resistencia a los antibióticos: qué es y por qué nos afecta a todos.', 'mrsa.webp'],
      ['Cuando hay un brote: qué sabemos y qué sigue en estudio.', 'mpox.webp'],
      ['COVID-19: ¿qué conviene saber hoy?', 'coronavirus.webp'],
      ['¿Cuándo debería visitar a un infectólogo?', 'coronavirus-tem.webp'],
      ['¿Qué puedo esperar de mi primera consulta de infectología?', null],
    ],
    cierre: CIERRE_CONTENIDO,
  },
  voz: {
    titulo: 'Una voz de referencia',
    destacado: 'Identificaremos conversaciones de interés público donde su criterio pueda orientar a la comunidad y aportar contexto científico.',
    temas: [
      ['Pandemias y enfermedades emergentes', 'Dar contexto a noticias sobre COVID-19, brotes y otras enfermedades infecciosas de actualidad.', 'mpox-celula.webp', 'Célula infectada con el virus de la viruela símica'],
      ['Mitos sobre virus, bacterias y antibióticos', 'Partir de una duda frecuente en consulta para explicar las diferencias entre virus y bacterias.', 'influenza.webp', 'Partícula del virus de la influenza al microscopio electrónico'],
      ['Prevención, salud pública y consulta', 'Llevar las preguntas cotidianas a una conversación con el especialista.', 'agar-sangre.webp', 'Colonias de bacterias en una placa de agar sangre'],
    ],
  },
  identidad: {
    titulo: 'Una marca personal con identidad propia',
    destacado: 'Definiremos una voz y una identidad visual reconocibles, con fotografía profesional y una línea gráfica coherente en cada publicación.',
    parrafos: [
      'Del tema al video publicado, nuestro equipo se ocupa de cada etapa para que usted se concentre en lo que quiere contar.',
      'Queremos que su imagen sea reconocible, memorable y genere confianza desde el primer contacto.',
    ],
  },
  horas: 'No necesita convertirse en creador de contenido ni dedicar tiempo constantemente a sus redes sociales.',
  equipo: [
    'Diseñar la estrategia de comunicación.',
    'Investigar los temas y preparar las preguntas.',
    'Dirigirlo profesionalmente frente a cámara.',
    'Producir videos en formatos conversacionales o tipo podcast.',
    'Editar y adaptar cada pieza para redes sociales.',
    'Gestionar sus publicaciones.',
    'Evaluar los resultados y las oportunidades de crecimiento.',
  ],
  objetivos: {
    intro: 'Más allá de administrar sus redes sociales, queremos ayudarlo a construir un activo profesional que fortalezca su posicionamiento con el paso del tiempo. Nuestros objetivos serán:',
    lista: [
      'Mayor visibilidad y reconocimiento profesional.',
      'Una comunidad que valore su conocimiento.',
      'Más confianza y recordación entre potenciales pacientes.',
      'Una reputación más sólida entre colegas y referentes médicos.',
      'Nuevas oportunidades de consulta privada, referencia médica y exposición en medios.',
      'Una marca personal que gane valor con el tiempo.',
    ],
  },
  invitacion: 'Queremos ayudarlo a hacerlo posible',
  directorio: 'https://hospitaldelvalle.com/medicos/328',
  creditos: ['mrsa', 'penicillium', 'coronavirus', 'agar', 'influenza', 'mpox', 'coronavirusTem', 'mpoxCelula', 'estudio'],
};

export const YENY = {
  pagina: 'yeny-maldonado',
  tema: 'yeny',
  nombre: ['Dra. Yeny', 'Maldonado'],
  especialidad: 'Reumatología',
  lema: 'Transformando el conocimiento médico en confianza, alcance y nuevas oportunidades',
  saludo: 'la Dra. Yeny Maldonado',
  retrato: {src: 'retrato-yeny.webp', ancho: 436, alto: 557, alt: 'Retrato de la Dra. Yeny Maldonado con bata blanca y lentes'},
  fondo: {src: 'mano-negativo.webp', ancho: 1100, alto: 1562},
  menu: [['Contenido', 'contenido'], ['Ciudades', 'ciudades'], ['Tres horas', 'tres-horas'], ['Objetivos', 'objetivos']],
  vision: {
    imagen: {src: 'roentgen.webp', ancho: 900, alto: 1246, alt: 'La primera radiografía médica de la historia: la mano de Anna Bertha Röntgen, 1895', vertical: true},
    destacado: 'Cada día, muchas personas conviven con dolores articulares, molestias musculares y síntomas que afectan su calidad de vida, sin conocer plenamente cómo la reumatología podría ayudarlas.',
    parrafos: [
      'Su formación, experiencia y conocimiento representan una gran oportunidad para conectar con estas personas y construir una presencia digital que amplifique el impacto de su labor médica.',
      'Desde Cluster Media queremos acompañarla en este proceso, construyendo una marca personal alineada con su prestigio profesional, capaz de generar confianza, reconocimiento y nuevas oportunidades de crecimiento.',
    ],
  },
  descubrir: {
    titulo: 'Que más personas descubran cómo usted puede ayudarlas',
    imagen: {src: 'manos-mayores.webp', ancho: 1700, alto: 1194, alt: 'Manos de una persona mayor apoyadas en un bastón'},
    parrafos: [
      'Queremos aprovechar las plataformas digitales para acercar su conocimiento a personas que podrían beneficiarse de una valoración especializada.',
      'Imaginemos que una persona que lleva meses conviviendo con dolor encuentra uno de sus videos, se identifica con lo que usted explica, comienza a seguirla y, cuando decide buscar atención especializada, recuerda su nombre.',
    ],
    destacado: CONEXION,
  },
  contenido: {
    titulo: 'Pasar de informar a conectar',
    intro: 'Desarrollaremos contenidos que combinen el conocimiento científico con las experiencias reales de las personas. Algunos ejemplos:',
    piezas: [
      ['¿Por qué me levanto con las manos rígidas?', 'mano.webp'],
      ['¿Es normal vivir con dolor después de los 40 años?', 'codo.webp'],
      ['¿Por qué algunas personas sienten dolor aunque sus exámenes parezcan normales?', 'cervical.webp'],
      ['Fibromialgia: comprendiendo una enfermedad invisible.', 'cervical-frontal.webp'],
      ['¿Qué diferencia existe entre la artritis y la artrosis?', 'mano-artrosis.webp'],
      ['¿Cuándo debería visitar a un reumatólogo?', null],
      ['¿Cómo influyen las enfermedades reumáticas en nuestra calidad de vida?', 'manos-mayores.webp'],
    ],
    cierre: CIERRE_CONTENIDO,
  },
  ciudades: {
    titulo: 'Potenciar su presencia regional',
    destacado: 'Su atención médica en diferentes ciudades representa una oportunidad estratégica.',
    parrafos: [
      'A través de una comunicación segmentada, podemos fortalecer su reconocimiento en San Pedro Sula, El Progreso, Santa Bárbara y Tela, acercando su conocimiento y sus servicios a nuevas audiencias.',
      'Esto también permitirá comunicar estratégicamente sus jornadas de atención, facilitando que más personas conozcan su disponibilidad y puedan solicitar una cita.',
    ],
    // En el orden de la carretera; "tramo" es la fracción de la ruta en la que se llega a cada una.
    lugares: [
      {nombre: 'Santa Bárbara', lon: -88.2353, lat: 14.9194, tramo: 0, lado: 'izquierda'},
      {nombre: 'San Pedro Sula', lon: -88.025, lat: 15.5042, tramo: 0.5165, lado: 'izquierda'},
      {nombre: 'El Progreso', lon: -87.7991, lat: 15.4, tramo: 0.6715, lado: 'derecha'},
      {nombre: 'Tela', lon: -87.4567, lat: 15.7744, tramo: 1, lado: 'derecha'},
    ],
  },
  identidad: {
    titulo: 'Una marca personal con identidad propia',
    destacado: 'Construiremos una presencia digital que refleje su personalidad, profesionalismo y calidez humana.',
    parrafos: [
      'Desarrollaremos una identidad visual moderna, elegante y coherente, acompañada de fotografía profesional y contenido audiovisual de alta calidad.',
      'Queremos que su imagen sea reconocible, memorable y genere confianza desde el primer contacto.',
    ],
  },
  horas: 'No necesita convertirse en creadora de contenido ni dedicar tiempo constantemente a sus redes sociales.',
  equipo: [
    'Diseñar la estrategia de comunicación.',
    'Investigar y preparar los temas.',
    'Dirigirla profesionalmente frente a cámara.',
    'Producir videos en formatos naturales y conversacionales.',
    'Diseñar y editar los contenidos.',
    'Gestionar sus publicaciones.',
    'Evaluar los resultados y las oportunidades de crecimiento.',
  ],
  objetivos: {
    intro: 'Más allá de administrar sus redes sociales, queremos ayudarla a construir un activo profesional que fortalezca su posicionamiento con el paso del tiempo. Nuestros objetivos serán:',
    lista: [
      'Ampliar su reconocimiento profesional.',
      'Construir una audiencia relevante.',
      'Generar confianza antes de la primera consulta.',
      'Incrementar las oportunidades de captación de pacientes.',
      'Fortalecer las referencias entre profesionales de la salud.',
      'Consolidar su posicionamiento como referente en reumatología.',
    ],
  },
  invitacion: 'Queremos ayudarla a hacerlo posible',
  directorio: 'https://hospitaldelvalle.com/medicos/260',
  creditos: ['mano', 'roentgen', 'manos', 'codo', 'cervical', 'cervicalFrontal', 'artrosis', 'estudio'],
};

const commons = archivo => `https://commons.wikimedia.org/wiki/File:${archivo}`;
const BY2 = ['CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0'];
const BY4 = ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0'];
const CC0 = ['CC0', 'https://creativecommons.org/publicdomain/zero/1.0/deed.es'];
const DP = ['dominio público'];
// [obra, autoría, enlace, licencia]
export const CREDITOS = {
  mrsa: ['Staphylococcus aureus resistente a la meticilina', 'NIAID', commons('Methicillin-Resistant_Staphylococcus_Aureus_(MRSA)_Bacteria_colorized_scanning_electron_micrograph_-_44.jpg'), BY2, 'recortada'],
  penicillium: ['Placa de cultivo de Penicillium', 'Wellcome Collection', commons('Culture_plate_of_penicillium_mould,_London,_England_Wellcome_L0059174.jpg'), BY4, 'recortada'],
  coronavirus: ['SARS-CoV-2', 'NIAID', commons('Novel_Coronavirus_SARS-CoV-2_(49557550781).jpg'), BY2],
  coronavirusTem: ['SARS-CoV-2, microscopía de transmisión', 'NIAID', commons('Novel_Coronavirus_SARS-CoV-2_(49534370233).jpg'), BY2],
  agar: ['Pseudomonas aeruginosa en agar sangre', 'Ajay Kumar Chaurasiya', commons('Pseudomonas_aeruginosa_Colonies_on_Blood_Agar_from_Pleural_Fluid.jpg'), BY4],
  influenza: ['Virus de la influenza', 'CDC / E. L. Palmer, M. L. Martin; foto de Cynthia Goldsmith', commons('Influenza_virus_particle_8430_lores.jpg'), DP],
  mpox: ['Virus de la viruela símica', 'NIAID', commons('Monkeypox_Virus_(52100927731).jpg'), BY2],
  mpoxCelula: ['Célula infectada con viruela símica', 'NIAID', commons('Monkeypox_Virus_(52097193159).jpg'), BY2],
  mano: ['Radiografía de mano', 'Mikael Häggström', commons('X-ray_of_normal_hand_by_dorsoplantar_projection.jpg'), CC0],
  codo: ['Radiografía de codo', 'Mikael Häggström', commons('X-ray_of_normal_elbow_by_lateral_projection.jpg'), CC0],
  roentgen: ['Primera radiografía médica, 1895', 'Wilhelm Röntgen', commons("First_medical_X-ray_by_Wilhelm_R%C3%B6ntgen_of_his_wife_Anna_Bertha_Ludwig%27s_hand_-_18951222.jpg"), DP],
  manos: ['Old Hands', 'Sharada Prasad CS', commons('Old_Hands.jpg'), BY2],
  cervical: ['Columna cervical, lateral', 'Radiología, UC San Diego Health', commons('X-ray_of_the_cervical_spine_of_a_20_year_old_male_-_lateral.jpg'), DP],
  cervicalFrontal: ['Columna cervical, frontal', 'Radiología, UC San Diego Health', commons('X-ray_of_the_cervical_spine_of_a_20_year_old_male_-_anteroposterior.jpg'), DP],
  artrosis: ['Radiografía de mano con artrosis', 'Wellcome Collection', commons('X-ray_of_hand_deformed_by_osteo-arthritis._Wellcome_M0019124.jpg'), BY4],
  estudio: ['Estudio de podcast de SPNN', 'Myotus', commons('Microphones_in_SPNN_Podcast_studio-01.jpg'), BY4, 'en blanco y negro'],
};
