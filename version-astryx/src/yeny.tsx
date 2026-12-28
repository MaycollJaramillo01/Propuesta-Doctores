// Textos tal como los entregó Cluster Media.
import {Landing, type Doctor} from './Landing';
import {yenyTheme} from './themes/yeny/yeny.js';
import './themes/yeny/yeny.css';
import retrato from './media/retrato-yeny.webp';
import avatar from './media/instagram-maldonado.jpg';

const doctora: Doctor = {
  pagina: 'yeny-maldonado',
  tema: yenyTheme,
  nombre: 'Dra. Yeny Maldonado',
  lema: 'Transformando el conocimiento médico en confianza, alcance y nuevas oportunidades',
  saludo: 'la Dra. Yeny Maldonado',
  instagram: 'https://www.instagram.com/dra.yenymaldonado/',
  usuario: 'dra.yenymaldonado',
  avatar,
  retrato: {src: retrato, ancho: 436, alto: 557, alt: 'Retrato de la Dra. Yeny Maldonado con bata blanca y lentes'},
  burbujas: ['¿Cuándo debería visitar a un reumatólogo?', '¿Por qué me levanto con las manos rígidas?'],
  vision: {
    destacado:
      'Cada día, muchas personas conviven con dolores articulares, molestias musculares y síntomas que afectan su calidad de vida, sin conocer plenamente cómo la reumatología podría ayudarlas.',
    parrafos: [
      'Su formación, experiencia y conocimiento representan una gran oportunidad para conectar con estas personas y construir una presencia digital que amplifique el impacto de su labor médica.',
      'Desde Cluster Media queremos acompañarla en este proceso, construyendo una marca personal alineada con su prestigio profesional, capaz de generar confianza, reconocimiento y nuevas oportunidades de crecimiento.',
    ],
  },
  descubrir: {
    titulo: 'Que más personas descubran cómo usted puede ayudarlas',
    parrafos: [
      'Queremos aprovechar las plataformas digitales para acercar su conocimiento a personas que podrían beneficiarse de una valoración especializada.',
      'Imaginemos que una persona que lleva meses conviviendo con dolor encuentra uno de sus videos, se identifica con lo que usted explica, comienza a seguirla y, cuando decide buscar atención especializada, recuerda su nombre.',
    ],
    destacado:
      'Ese es el tipo de conexión que queremos construir: una relación de confianza que comienza incluso antes de la primera consulta.',
  },
  contenido: {
    titulo: 'Pasar de informar a conectar',
    intro:
      'Desarrollaremos contenidos que combinen el conocimiento científico con las experiencias reales de las personas. Algunos ejemplos:',
    piezas: [
      '¿Por qué me levanto con las manos rígidas?',
      '¿Es normal vivir con dolor después de los 40 años?',
      '¿Por qué algunas personas sienten dolor aunque sus exámenes parezcan normales?',
      'Fibromialgia: comprendiendo una enfermedad invisible.',
      '¿Qué diferencia existe entre la artritis y la artrosis?',
      '¿Cuándo debería visitar a un reumatólogo?',
      '¿Cómo influyen las enfermedades reumáticas en nuestra calidad de vida?',
    ],
    cierre: 'Queremos que las personas encuentren en sus redes un espacio de orientación, conocimiento y comprensión.',
  },
  ciudades: {
    titulo: 'Potenciar su presencia regional',
    destacado: 'Su atención médica en diferentes ciudades representa una oportunidad estratégica.',
    parrafos: [
      'A través de una comunicación segmentada, podemos fortalecer su reconocimiento en San Pedro Sula, El Progreso, Santa Bárbara y Tela, acercando su conocimiento y sus servicios a nuevas audiencias.',
      'Esto también permitirá comunicar estratégicamente sus jornadas de atención, facilitando que más personas conozcan su disponibilidad y puedan solicitar una cita.',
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
    intro:
      'Más allá de administrar sus redes sociales, queremos ayudarla a construir un activo profesional que fortalezca su posicionamiento con el paso del tiempo. Nuestros objetivos serán:',
    lista: [
      'Ampliar su reconocimiento profesional.',
      'Construir una audiencia relevante.',
      'Generar confianza antes de la primera consulta.',
      'Incrementar las oportunidades de captación de pacientes.',
      'Fortalecer las referencias entre profesionales de la salud.',
      'Consolidar su posicionamiento como referente en reumatología.',
    ],
  },
  invitacion: 'Queremos ayudarla a hacerlo posible.',
  creditos: {
    directorio: 'https://hospitaldelvalle.com/medicos/260',
    instagram: 'Instagram de la doctora',
    mapa: ' Mapa: Natural Earth.',
  },
};

export default function Page() {
  return <Landing doctor={doctora} />;
}
