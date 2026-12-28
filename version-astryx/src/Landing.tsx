import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './fuentes.css';
import type {ComponentProps, ReactNode, SVGProps} from 'react';
import * as stylex from '@stylexjs/stylex';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import es from '@astryxdesign/core/locales/es-ES.generated.js';
import {Theme, MediaTheme} from '@astryxdesign/core/theme';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Center} from '@astryxdesign/core/Center';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {Section} from '@astryxdesign/core/Section';
import {StackItem} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TopNav, TopNavItem} from '@astryxdesign/core/TopNav';
import {VStack} from '@astryxdesign/core/VStack';
import {CIUDADES, MAPA} from './mapa';
import estudio from './media/estudio.webp';
import marca from './media/marca.svg';

const SITIO = 'https://propuesta-doctores.vercel.app';

export type Doctor = {
  /** Nombre de la página publicada y de su imagen de vista previa. */
  pagina: string;
  tema: ComponentProps<typeof Theme>['theme'];
  nombre: string;
  lema: string;
  saludo: string;
  instagram: string;
  usuario: string;
  avatar: string;
  retrato: {src: string; ancho: number; alto: number; alt: string; esBusto?: boolean};
  /** Preguntas que rodean el retrato: derecha e izquierda. */
  burbujas: [string, string];
  vision: {destacado: string; parrafos: string[]};
  descubrir: {titulo: string; parrafos: string[]; destacado: string};
  contenido: {titulo: string; intro: string; piezas: string[]; cierre: string};
  /** Sección oscura: ciudades donde atiende o temas en los que es referente. */
  ciudades?: {titulo: string; destacado: string; parrafos: string[]};
  voz?: {titulo: string; destacado: string; temas: {titulo: string; texto: string}[]};
  identidad: {titulo: string; destacado: string; parrafos: string[]};
  horas: string;
  equipo: string[];
  objetivos: {intro: string; lista: string[]};
  invitacion: string;
  creditos: {directorio: string; instagram: string; mapa?: string};
};

const ESCRITORIO = '@media (min-width: 900px)';
const ANGOSTO = '@media (max-width: 359px)';
const TABLETA = '@media (min-width: 640px)';
const QUIETO = '@media (prefers-reduced-motion: reduce)';
const aparecer = stylex.keyframes({from: {opacity: 0, transform: 'translateY(16px)'}});
const TONOS = ['vivo', 'oscuro', 'suave'] as const;

const s = stylex.create({
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    paddingInline: 'max(var(--orilla), calc(50% - 620px))',
    paddingBlock: 'var(--spacing-2)',
    backgroundColor: 'var(--color-background-body)',
  },
  enlaces: {display: {default: 'none', [ESCRITORIO]: 'flex'}},
  ancla: {scrollMarginTop: 'var(--spacing-12)', containerType: 'inline-size'},
  relleno: {paddingInline: 'var(--orilla)', paddingBlock: 'var(--ritmo)'},
  ancho: {width: '100%', maxWidth: 1240, marginInline: 'auto'},
  // cqw mide la sección; vw incluiría la barra de desplazamiento y desbordaría la página.
  aSangre: {marginInlineEnd: 'calc(50% - 50cqw)'},
  medida: {maxWidth: '62ch'},
  titular: {maxWidth: '18ch'},
  dosColumnas: {
    display: 'grid',
    alignItems: 'center',
    gap: {default: 'var(--spacing-12)', [ESCRITORIO]: 'clamp(3rem, 7vw, 7rem)'},
    gridTemplateColumns: {default: 'minmax(0, 1fr)', [ESCRITORIO]: 'minmax(0, 1fr) minmax(0, 1fr)'},
  },
  arriba: {alignItems: 'start'},

  portada: {
    marginInline: {default: 'var(--spacing-3)', [ESCRITORIO]: 'var(--spacing-6)'},
    borderRadius: 'var(--radius-page)',
    overflow: 'hidden',
  },
  portadaRelleno: {
    paddingInline: {default: 'var(--spacing-5)', [ESCRITORIO]: 'calc(var(--orilla) - var(--spacing-6))'},
  },
  portadaRejilla: {
    display: 'grid',
    gap: {default: 'var(--spacing-8)', [TABLETA]: 'var(--spacing-10)'},
    gridTemplateColumns: {default: 'minmax(0, 1fr)', [TABLETA]: 'minmax(0, 1.15fr) minmax(0, 1fr)'},
    minHeight: {default: null, [ESCRITORIO]: 'min(48rem, 60vw, calc(100svh - 6.5rem))'},
  },
  portadaTexto: {
    alignSelf: 'center',
    paddingBlockStart: {default: 'var(--spacing-10)', [TABLETA]: 'var(--spacing-12)'},
    paddingBlockEnd: {default: 0, [TABLETA]: 'var(--spacing-12)'},
  },
  soloAncho: {display: {default: 'none', [TABLETA]: 'inline-flex'}},
  figura: {
    position: 'relative',
    alignSelf: 'end',
    justifySelf: {default: 'start', [TABLETA]: 'center'},
    width: '100%',
    maxWidth: {default: 'min(17.5rem, 70vw)', [TABLETA]: '33rem'},
  },
  disco: {
    position: 'absolute',
    insetInline: '4%',
    bottom: '-22%',
    aspectRatio: '1',
    borderRadius: 'var(--radius-full)',
    backgroundColor: 'var(--color-background-yellow)',
  },
  retrato: {position: 'relative', display: 'block', width: '100%', height: 'auto'},
  burbuja: {
    position: 'absolute',
    width: 'max-content',
    maxWidth: {default: '8.5rem', [ESCRITORIO]: '13.5rem'},
    animationName: {default: aparecer, [QUIETO]: 'none'},
    animationDuration: 'var(--duration-slow)',
    animationTimingFunction: 'var(--ease-entrance)',
    animationFillMode: 'backwards',
  },
  noAngosto: {display: {default: null, [ANGOSTO]: 'none'}},
  burbujaA: {
    top: {default: '4%', [ESCRITORIO]: '14%'},
    insetInlineEnd: {default: 'max(-3.6rem, calc(100% - 100vw + 3.25rem))', [TABLETA]: '-2%', [ESCRITORIO]: '-7%'},
    animationDelay: '200ms',
  },
  burbujaB: {
    bottom: '12%',
    insetInlineStart: {default: 'calc(var(--spacing-3) * -1)', [TABLETA]: '-6%', [ESCRITORIO]: '-16%'},
    animationDelay: '450ms',
  },

  // Busto: más ancho que alto. En el celular se corre a la izquierda para dejar sitio a la pregunta.
  figuraBusto: {
    width: {default: '100%', [TABLETA]: 'calc(100% + 4rem)', [ESCRITORIO]: 'calc(100% + var(--orilla) - var(--spacing-6) + clamp(0rem, (100vw - 900px) / 4, 6rem))'},
    maxWidth: {default: '27rem', [ESCRITORIO]: '46rem'},
    marginInlineStart: {default: '-2.75rem', [ESCRITORIO]: 'clamp(-6rem, (900px - 100vw) / 4, 0rem)'},
    justifySelf: 'start',
  },
  discoBusto: {insetInline: '14%', bottom: '-26%'},
  burbujaABusto: {
    top: {default: '-6%', [TABLETA]: '-38%', [ESCRITORIO]: '-4.75rem'},
    insetInlineEnd: {default: '-3.25rem', [TABLETA]: 'var(--spacing-4)', [ESCRITORIO]: '7%'},
  },
  burbujaBBusto: {
    display: {default: 'none', [ESCRITORIO]: 'block'},
    insetInlineStart: '-10%',
    bottom: '5%',
  },

  video: {width: '100%', maxWidth: '20rem', marginInline: 'auto', overflow: 'hidden'},
  videoRetrato: {
    position: 'absolute',
    insetInlineStart: '50%',
    bottom: 0,
    height: '74%',
    width: 'auto',
    maxWidth: 'none',
    transform: 'translateX(-50%)',
  },
  videoTexto: {position: 'absolute', insetInline: 0, top: 0},
  videoPie: {position: 'absolute', insetInline: 'var(--spacing-3)', bottom: 'var(--spacing-3)', width: 'auto'},

  pregunta: {
    width: {default: '16.5rem', [ESCRITORIO]: '21.5rem'},
    height: {default: '21rem', [ESCRITORIO]: '25rem'},
  },
  lleno: {height: '100%'},
  fijo: {flexShrink: 0},

  tema: {paddingBlock: 'var(--spacing-6)'},
  mapa: {position: 'relative', width: '100%'},
  mapaSvg: {display: 'block', width: '100%', height: 'auto', borderRadius: 'var(--radius-container)'},
  tierra: {fill: 'var(--color-border)'},
  vecinos: {fill: 'var(--color-background-muted)', opacity: 0.6},
  ciudad: {position: 'absolute', width: 'max-content', transform: 'translateY(-50%)'},
  ciudadIzquierda: {transform: 'translate(-100%, -50%)', flexDirection: 'row-reverse'},
  punto: {
    width: 'var(--spacing-3)',
    height: 'var(--spacing-3)',
    borderRadius: 'var(--radius-full)',
    backgroundColor: 'var(--color-accent)',
  },

  foto: {
    display: 'block',
    width: '100%',
    height: 'auto',
    aspectRatio: {default: '4 / 3', [ESCRITORIO]: '21 / 9'},
    objectFit: 'cover',
    borderRadius: 'var(--radius-page)',
  },

  mes: {maxWidth: '25rem'},
  dia: {
    aspectRatio: '1',
    borderRadius: 'var(--radius-element)',
    backgroundColor: 'var(--color-background-surface)',
  },
  jornada: {backgroundColor: 'var(--color-accent)', color: 'var(--color-on-accent)'},

  cierre: {
    overflow: 'hidden',
    marginInline: {default: 'var(--spacing-3)', [ESCRITORIO]: 'var(--spacing-6)'},
    borderRadius: 'var(--radius-page)',
  },
  logo: {width: 'var(--spacing-8)', height: 'var(--spacing-8)'},
  marcaTexto: {
    letterSpacing: '-0.045em',
    fontSize: {default: null, [ANGOSTO]: 'var(--font-size-lg)'},
  },
});

function Bloque({id, titulo, variant = 'transparent', children}: {
  id: string;
  titulo: string;
  variant?: 'transparent' | 'oscuro' | 'suave';
  children: ReactNode;
}) {
  return (
    <Section id={id} role="region" aria-label={titulo} variant={variant} padding={0} xstyle={s.ancla}>
      <StackItem xstyle={s.relleno}>
        <VStack gap={10} xstyle={s.ancho}>{children}</VStack>
      </StackItem>
    </Section>
  );
}

function Titular({children}: {children: ReactNode}) {
  return <Heading level={2} type="display-2" textWrap="balance" xstyle={s.titular}>{children}</Heading>;
}

function Parrafo({children}: {children: ReactNode}) {
  return <Text as="p" display="block" size="lg" color="secondary" textWrap="pretty" xstyle={s.medida}>{children}</Text>;
}

function Destacado({children}: {children: ReactNode}) {
  return <Text as="p" display="block" type="display-3" textWrap="pretty" xstyle={s.medida}>{children}</Text>;
}

const Reproducir = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M6 3.8v16.4a1 1 0 0 0 1.5.86l13.6-8.2a1 1 0 0 0 0-1.72L7.5 2.94A1 1 0 0 0 6 3.8Z" /></svg>
);

// WhatsApp de Cluster Media, con el mensaje ya escrito.
const whatsapp = ({saludo}: Doctor) =>
  'https://wa.me/50495876851?text=' +
  encodeURIComponent(`Hola, soy ${saludo}. Vi la página que me prepararon y quiero conversar.`);

export function Logo() {
  return (
    <HStack gap={2} vAlign="center">
      <img src={marca} alt="" {...stylex.props(s.logo)} />
      <Text type="large" size="xl" weight="bold" xstyle={s.marcaTexto}>
        cluster<Text type="inherit" weight="normal">media</Text>
      </Text>
    </HStack>
  );
}

function Navegacion({doctor}: {doctor: Doctor}) {
  return (
    <TopNav
      label="Principal"
      xstyle={s.nav}
      heading={<Logo />}
      endContent={
        <HStack gap={2} vAlign="center">
          <HStack gap={1} xstyle={s.enlaces}>
            <TopNavItem label="Contenido" href="#contenido" />
            {doctor.ciudades && <TopNavItem label="Ciudades" href="#ciudades" />}
            {doctor.voz && <TopNavItem label="Su voz" href="#voz" />}
            <TopNavItem label="Tres horas" href="#tres-horas" />
            <TopNavItem label="Objetivos" href="#objetivos" />
          </HStack>
          <Button label="WhatsApp" variant="primary" href={whatsapp(doctor)} />
        </HStack>
      }
    />
  );
}

function Portada({doctor}: {doctor: Doctor}) {
  const {src, ancho, alto, alt, esBusto} = doctor.retrato;
  return (
    <Section role="region" aria-label="Presentación" variant="suave" padding={0} xstyle={s.portada}>
      <StackItem xstyle={s.portadaRelleno}>
      <StackItem xstyle={[s.ancho, s.portadaRejilla]}>
        <VStack gap={8} xstyle={s.portadaTexto}>
          <VStack gap={5}>
            <Heading level={1} type="display-1">{doctor.nombre}</Heading>
            <Destacado>{doctor.lema}</Destacado>
          </VStack>
          <HStack gap={3} wrap="wrap">
            <Button label="Ver cómo lo haremos" variant="primary" size="lg" href="#vision" />
            <Button label="Ver su Instagram" size="lg" href={doctor.instagram} xstyle={s.soloAncho} />
          </HStack>
          <Text color="secondary">Posicionamiento y crecimiento digital | Cluster Media</Text>
        </VStack>
        <StackItem xstyle={[s.figura, esBusto && s.figuraBusto]}>
          <StackItem aria-hidden xstyle={[s.disco, esBusto && s.discoBusto]} />
          <img src={src} width={ancho} height={alto} alt={alt} {...stylex.props(s.retrato)} />
          <Card elevation="med" padding={3} xstyle={[s.burbuja, s.burbujaA, esBusto && s.burbujaABusto, s.noAngosto]}>
            <Text weight="medium">{doctor.burbujas[0]}</Text>
          </Card>
          <Card elevation="med" padding={3} xstyle={[s.burbuja, s.burbujaB, esBusto && s.burbujaBBusto]}>
            <Text weight="medium">{doctor.burbujas[1]}</Text>
          </Card>
        </StackItem>
      </StackItem>
      </StackItem>
    </Section>
  );
}

function Vision({doctor: {vision}}: {doctor: Doctor}) {
  return (
    <Bloque id="vision" titulo="Nuestra visión">
      <StackItem xstyle={[s.dosColumnas, s.arriba]}>
        <Titular>Nuestra visión</Titular>
        <VStack gap={6}>
          <Destacado>{vision.destacado}</Destacado>
          {vision.parrafos.map(texto => <Parrafo key={texto}>{texto}</Parrafo>)}
        </VStack>
      </StackItem>
    </Bloque>
  );
}

function Descubrir({doctor}: {doctor: Doctor}) {
  const {descubrir} = doctor;
  return (
    <Bloque id="descubrir" titulo={descubrir.titulo} variant="suave">
      <StackItem xstyle={s.dosColumnas}>
        <Card variant="vivo" padding={0} elevation="med" xstyle={s.video}>
          <AspectRatio ratio={9 / 16}>
            <StackItem xstyle={s.lleno}>
              <img src={doctor.retrato.src} alt="" {...stylex.props(s.videoRetrato)} />
              <VStack padding={5} xstyle={s.videoTexto}>
                <Heading level={3} type="display-3" textWrap="balance">{doctor.contenido.piezas[0]}</Heading>
              </VStack>
              <Card padding={2} xstyle={s.videoPie}>
                <HStack gap={2} vAlign="center">
                  <Avatar src={doctor.avatar} name={doctor.nombre} size="md" tooltip={false} xstyle={s.noAngosto} />
                  <StackItem size="fill"><Text display="block" size="sm" weight="semibold" maxLines={1}>{doctor.usuario}</Text></StackItem>
                  <Button label="Seguir" size="sm" variant="primary" href={doctor.instagram} xstyle={s.fijo} />
                </HStack>
              </Card>
            </StackItem>
          </AspectRatio>
        </Card>
        <VStack gap={8}>
          <Titular>{descubrir.titulo}</Titular>
          {descubrir.parrafos.map(texto => <Parrafo key={texto}>{texto}</Parrafo>)}
          <Destacado>{descubrir.destacado}</Destacado>
        </VStack>
      </StackItem>
    </Bloque>
  );
}

function Contenido({doctor: {contenido}}: {doctor: Doctor}) {
  return (
    <Bloque id="contenido" titulo={contenido.titulo}>
      <StackItem xstyle={s.dosColumnas}>
        <Titular>{contenido.titulo}</Titular>
        <Parrafo>{contenido.intro}</Parrafo>
      </StackItem>
      <StackItem xstyle={s.aSangre}>
        <Carousel label="Ejemplos de contenido" gap={4} hasSnap>
          {contenido.piezas.map((pregunta, i) => {
            const tono = TONOS[i % 3];
            const tarjeta = (
              <Card key={pregunta} variant={tono} padding={6} xstyle={s.pregunta}>
                <VStack vAlign="between" xstyle={s.lleno}>
                  <Icon icon={Reproducir} size="lg" />
                  <Heading level={3} type="display-3" textWrap="pretty">{pregunta}</Heading>
                </VStack>
              </Card>
            );
            return tono === 'oscuro' ? <MediaTheme key={pregunta} mode="dark">{tarjeta}</MediaTheme> : tarjeta;
          })}
        </Carousel>
      </StackItem>
      <Destacado>{contenido.cierre}</Destacado>
    </Bloque>
  );
}

function Ciudades({ciudades}: {ciudades: NonNullable<Doctor['ciudades']>}) {
  return (
    <MediaTheme mode="dark">
      <Bloque id="ciudades" titulo={ciudades.titulo} variant="oscuro">
        <StackItem xstyle={s.dosColumnas}>
          <VStack gap={8}>
            <Titular>{ciudades.titulo}</Titular>
            <Destacado>{ciudades.destacado}</Destacado>
            {ciudades.parrafos.map(texto => <Parrafo key={texto}>{texto}</Parrafo>)}
          </VStack>
          <StackItem role="img" aria-label="Mapa del norte de Honduras con San Pedro Sula, El Progreso, Santa Bárbara y Tela" xstyle={s.mapa}>
            <svg viewBox={`0 0 ${MAPA.ancho} ${MAPA.alto}`} aria-hidden {...stylex.props(s.mapaSvg)}>
              <path d={MAPA.vecinos} {...stylex.props(s.vecinos)} />
              <path d={MAPA.honduras} {...stylex.props(s.tierra)} />
            </svg>
            {CIUDADES.map(({nombre, x, y}, i) => (
              <HStack key={nombre} gap={2} vAlign="center" style={{left: `${x}%`, top: `${y}%`}} xstyle={[s.ciudad, i % 2 === 0 && s.ciudadIzquierda]}>
                <StackItem xstyle={s.punto} />
                <Text weight="semibold">{nombre}</Text>
              </HStack>
            ))}
          </StackItem>
        </StackItem>
      </Bloque>
    </MediaTheme>
  );
}

function Voz({voz}: {voz: NonNullable<Doctor['voz']>}) {
  return (
    <MediaTheme mode="dark">
      <Bloque id="voz" titulo={voz.titulo} variant="oscuro">
        <StackItem xstyle={[s.dosColumnas, s.arriba]}>
          <VStack gap={8}>
            <Titular>{voz.titulo}</Titular>
            <Destacado>{voz.destacado}</Destacado>
          </VStack>
          <VStack>
            {voz.temas.map(({titulo, texto}) => (
              <StackItem key={titulo}>
                <Divider />
                <VStack gap={3} xstyle={s.tema}>
                  <Heading level={3} type="display-3" color="accent" textWrap="balance">{titulo}</Heading>
                  <Parrafo>{texto}</Parrafo>
                </VStack>
              </StackItem>
            ))}
          </VStack>
        </StackItem>
      </Bloque>
    </MediaTheme>
  );
}

function Identidad({doctor: {identidad}}: {doctor: Doctor}) {
  return (
    <Bloque id="identidad" titulo={identidad.titulo}>
      <img src={estudio} width={1024} height={683} alt="Micrófono de estudio" {...stylex.props(s.foto)} />
      <StackItem xstyle={[s.dosColumnas, s.arriba]}>
        <Titular>{identidad.titulo}</Titular>
        <VStack gap={6}>
          <Destacado>{identidad.destacado}</Destacado>
          {identidad.parrafos.map(texto => <Parrafo key={texto}>{texto}</Parrafo>)}
        </VStack>
      </StackItem>
    </Bloque>
  );
}

function TresHoras({doctor}: {doctor: Doctor}) {
  return (
    <Bloque id="tres-horas" titulo="Solo tres horas de su tiempo al mes" variant="suave">
      <StackItem xstyle={[s.dosColumnas, s.arriba]}>
        <VStack gap={8}>
          <Titular>Solo tres horas de su tiempo al mes</Titular>
          <Parrafo>{doctor.horas}</Parrafo>
          <Grid columns={7} gap={1.5} aria-hidden xstyle={s.mes}>
            {Array.from({length: 28}, (_, i) => (
              <Center key={i} xstyle={[s.dia, i === 16 && s.jornada]}>
                {i === 16 && <Text color="inherit" weight="bold">3 h</Text>}
              </Center>
            ))}
          </Grid>
          <Destacado>
            Su participación se concentrará en una jornada mensual de tres horas, mientras nosotros
            nos encargamos del resto del proceso creativo y operativo, en coordinación con usted.
          </Destacado>
        </VStack>
        <Card padding={8}>
          <List
            density="spacious"
            edge="flush"
            hasDividers
            header={<Heading level={3} type="display-3">Nuestro equipo se encargará de:</Heading>}>
            {doctor.equipo.map(tarea => (
              <ListItem
                key={tarea}
                align="first-line"
                startContent={<Icon icon="check" color="accent" />}
                label={<Text type="large">{tarea}</Text>}
              />
            ))}
          </List>
        </Card>
      </StackItem>
    </Bloque>
  );
}

function Objetivos({doctor: {objetivos}}: {doctor: Doctor}) {
  return (
    <Bloque id="objetivos" titulo="Construyendo valor a largo plazo">
      <StackItem xstyle={s.dosColumnas}>
        <Titular>Construyendo valor a largo plazo</Titular>
        <Parrafo>{objetivos.intro}</Parrafo>
      </StackItem>
      <Grid columns={{minWidth: 300, max: 3}} columnGap={8} rowGap={10}>
        {objetivos.lista.map(objetivo => (
          <VStack key={objetivo} gap={5}>
            <Divider />
            <Heading level={3} type="display-3" textWrap="balance">{objetivo}</Heading>
          </VStack>
        ))}
      </Grid>
    </Bloque>
  );
}

function Cierre({doctor}: {doctor: Doctor}) {
  return (
    <MediaTheme mode="dark">
      <Section role="region" aria-label="Cierre" variant="oscuro" padding={0} xstyle={s.cierre}>
        <VStack gap={8} hAlign="center" xstyle={s.relleno}>
          <Heading level={2} type="display-2" justify="center" textWrap="balance">
            Su conocimiento tiene el potencial de llegar mucho más allá de su consultorio.
          </Heading>
          <Text type="display-3" color="accent" justify="center">{doctor.invitacion}</Text>
          <Button label="Escribir por WhatsApp" variant="primary" size="lg" href={whatsapp(doctor)} />
        </VStack>
      </Section>
    </MediaTheme>
  );
}

function Pie({doctor: {instagram, creditos}}: {doctor: Doctor}) {
  return (
    <VStack as="footer" xstyle={s.relleno}>
      <HStack gap={5} wrap="wrap" vAlign="center" hAlign="between" xstyle={s.ancho}>
        <Logo />
        <Text type="supporting" xstyle={s.medida}>
          Retrato: <Link href={creditos.directorio} type="supporting" hasUnderline>directorio médico del Hospital del Valle</Link>.
          Imagen de perfil: <Link href={instagram} type="supporting" hasUnderline>{creditos.instagram}</Link>.
          Micrófono: ilustración fotográfica generada.{creditos.mapa}
        </Text>
      </HStack>
    </VStack>
  );
}

/** Idioma, tema y datos del documento que comparten todas las páginas. */
export function Pagina({tema, titulo, descripcion, pagina, children}: {
  tema: Doctor['tema'];
  titulo: string;
  descripcion: string;
  /** Con ella, el enlace muestra la portada al compartirse (WhatsApp, redes). */
  pagina?: string;
  children: ReactNode;
}) {
  return (
    <InternationalizationProvider locale="es-ES" messages={{'es-ES': es}}>
      <Theme theme={tema} mode="light">
        <title>{titulo}</title>
        <link rel="icon" href={marca} />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content={descripcion} />
        {pagina && (
          <>
            <meta property="og:type" content="website" />
            <meta property="og:url" content={`${SITIO}/${pagina}`} />
            <meta property="og:title" content={titulo} />
            <meta property="og:description" content={descripcion} />
            <meta property="og:image" content={`${SITIO}/media/vista-${pagina}.jpg`} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
          </>
        )}
        {children}
      </Theme>
    </InternationalizationProvider>
  );
}

export function Landing({doctor}: {doctor: Doctor}) {
  return (
    <Pagina tema={doctor.tema} titulo={`${doctor.nombre} | Cluster Media`} descripcion={`${doctor.lema}.`} pagina={doctor.pagina}>
      <Navegacion doctor={doctor} />
      <VStack as="main">
        <Portada doctor={doctor} />
        <Vision doctor={doctor} />
        <Descubrir doctor={doctor} />
        <Contenido doctor={doctor} />
        {doctor.ciudades && <Ciudades ciudades={doctor.ciudades} />}
        {doctor.voz && <Voz voz={doctor.voz} />}
        <Identidad doctor={doctor} />
        <TresHoras doctor={doctor} />
        <Objetivos doctor={doctor} />
        <Cierre doctor={doctor} />
      </VStack>
      <Pie doctor={doctor} />
    </Pagina>
  );
}
