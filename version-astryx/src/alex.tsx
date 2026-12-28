// Textos de la versión original de Cluster Media para el Dr. Cardona, completados con los que
// comparten ambas landings. Los siete ejemplos de contenido salen de sus tres temas originales.
import {Landing, type Doctor} from './Landing';
import {alexTheme} from './themes/alex/alex.js';
import './themes/alex/alex.css';
import retrato from './media/retrato-alex.webp';
import avatar from './media/instagram-cardona.jpg';

const doctor: Doctor = {
  pagina: 'alex-cardona',
  tema: alexTheme,
  nombre: 'Dr. Alex Cardona',
  lema: 'Potenciando la visibilidad de su trayectoria médica',
  saludo: 'el Dr. Alex Cardona',
  instagram: 'https://www.instagram.com/dr._alex_cardona_infectologia_/',
  usuario: 'dr._alex_cardona_infectologia_',
  avatar,
  retrato: {src: retrato, ancho: 578, alto: 438, alt: 'Retrato del Dr. Alex Cardona con bata blanca y corbata', esBusto: true},
  burbujas: ['¿Cuándo debería visitar a un infectólogo?', '¿En qué se diferencia un virus de una bacteria?'],
  vision: {
    destacado:
      'Su formación internacional, su experiencia clínica y su participación en espacios científicos son el punto de partida para posicionarlo como referente en infectología entre pacientes, colegas y medios nacionales.',
    parrafos: [
      'Queremos que pacientes, colegas y medios encuentren en su voz la misma claridad y confianza que transmite en el consultorio.',
      'Desde Cluster Media queremos acompañarlo en este proceso, construyendo una marca personal alineada con su prestigio profesional, capaz de generar confianza, reconocimiento y nuevas oportunidades de crecimiento.',
    ],
  },
  descubrir: {
    titulo: 'Una presencia digital a la altura de su trayectoria',
    parrafos: [
      'Partiremos de las preguntas que escucha en consulta para explicar su especialidad con un lenguaje claro y accesible.',
      'Imaginemos que una persona que duda si necesita un antibiótico encuentra uno de sus videos, entiende lo que usted explica, comienza a seguirlo y, cuando decide buscar atención especializada, recuerda su nombre.',
    ],
    destacado:
      'Ese es el tipo de conexión que queremos construir: una relación de confianza que comienza incluso antes de la primera consulta.',
  },
  contenido: {
    titulo: 'De informar a conectar',
    intro:
      'Desarrollaremos contenidos que combinen el conocimiento científico con las dudas reales de las personas. Algunos ejemplos:',
    piezas: [
      '¿En qué se diferencia un virus de una bacteria?',
      '¿Por qué los antibióticos no curan una gripe?',
      'Resistencia a los antibióticos: qué es y por qué nos afecta a todos.',
      'Cuando hay un brote: qué sabemos y qué sigue en estudio.',
      'COVID-19: ¿qué conviene saber hoy?',
      '¿Cuándo debería visitar a un infectólogo?',
      '¿Qué puedo esperar de mi primera consulta de infectología?',
    ],
    cierre: 'Queremos que las personas encuentren en sus redes un espacio de orientación, conocimiento y comprensión.',
  },
  voz: {
    titulo: 'Una voz de referencia',
    destacado:
      'Identificaremos conversaciones de interés público donde su criterio pueda orientar a la comunidad y aportar contexto científico.',
    temas: [
      {
        titulo: 'Pandemias y enfermedades emergentes',
        texto: 'Dar contexto a noticias sobre COVID-19, brotes y otras enfermedades infecciosas de actualidad.',
      },
      {
        titulo: 'Mitos sobre virus, bacterias y antibióticos',
        texto: 'Partir de una duda frecuente en consulta para explicar las diferencias entre virus y bacterias.',
      },
      {
        titulo: 'Prevención, salud pública y consulta',
        texto: 'Llevar las preguntas cotidianas a una conversación con el especialista.',
      },
    ],
  },
  identidad: {
    titulo: 'Una marca personal con identidad propia',
    destacado:
      'Definiremos una voz y una identidad visual reconocibles, con fotografía profesional y una línea gráfica coherente en cada publicación.',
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
    intro:
      'Más allá de administrar sus redes sociales, queremos ayudarlo a construir un activo profesional que fortalezca su posicionamiento con el paso del tiempo. Nuestros objetivos serán:',
    lista: [
      'Mayor visibilidad y reconocimiento profesional.',
      'Una comunidad que valore su conocimiento.',
      'Más confianza y recordación entre potenciales pacientes.',
      'Una reputación más sólida entre colegas y referentes médicos.',
      'Nuevas oportunidades de consulta privada, referencia médica y exposición en medios.',
      'Una marca personal que gane valor con el tiempo.',
    ],
  },
  invitacion: 'Queremos ayudarlo a hacerlo posible.',
  creditos: {
    directorio: 'https://hospitaldelvalle.com/medicos/328',
    instagram: 'Instagram del doctor',
  },
};

export default function Page() {
  return <Landing doctor={doctor} />;
}
