// Entrada para el equipo: un acceso a la landing de cada doctor.
import * as stylex from '@stylexjs/stylex';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {Logo, Pagina} from './Landing';
import {yenyTheme} from './themes/yeny/yeny.js';
import './themes/yeny/yeny.css';
import alex from './media/retrato-alex.webp';
import yeny from './media/retrato-yeny.webp';

const DOCTORES = [
  {nombre: 'Dr. Alex Cardona', especialidad: 'Infectología', href: 'alex-cardona.html', src: alex, ancho: 578, alto: 438},
  {nombre: 'Dra. Yeny Maldonado', especialidad: 'Reumatología', href: 'yeny-maldonado.html', src: yeny, ancho: 436, alto: 557},
];

const s = stylex.create({
  pagina: {width: '100%', maxWidth: 1240, marginInline: 'auto', padding: 'var(--orilla)'},
  tarjeta: {overflow: 'hidden', backgroundColor: 'var(--color-background-muted)', borderColor: 'transparent'},
  retrato: {display: 'block', height: 'clamp(15rem, 28vw, 22rem)', width: 'auto', maxWidth: '100%', objectFit: 'contain', objectPosition: 'bottom', marginInline: 'auto'},
});

export default function Page() {
  return (
    <Pagina tema={yenyTheme} titulo="Cluster Media" descripcion="Posicionamiento y crecimiento digital.">
      <VStack as="main" gap={10} xstyle={s.pagina}>
        <Logo />
        <Heading level={1} type="display-2" textWrap="balance">Posicionamiento y crecimiento digital</Heading>
        <Grid columns={{minWidth: 280, max: 2}} gap={6}>
          {DOCTORES.map(({nombre, especialidad, href, src, ancho, alto}) => (
            <ClickableCard key={href} label={`${nombre}, ${especialidad}`} href={href} padding={0} xstyle={s.tarjeta}>
              <VStack gap={1} padding={6}>
                <Heading level={2} type="display-3">{nombre}</Heading>
                <Text color="secondary">{especialidad}</Text>
              </VStack>
              <img src={src} width={ancho} height={alto} alt="" {...stylex.props(s.retrato)} />
            </ClickableCard>
          ))}
        </Grid>
      </VStack>
    </Pagina>
  );
}
