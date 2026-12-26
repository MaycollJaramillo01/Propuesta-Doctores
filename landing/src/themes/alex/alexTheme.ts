import {defineTheme} from '@astryxdesign/core/theme';
import {yenyTheme} from '../yeny/yenyTheme';

export const colorModes = ['light'];

// Igual que el de la Dra. Maldonado, con el azul de la corbata del Dr. Cardona.
const vivo = '#a9c8d8';
const suave = '#d9e6ec';

export const alexTheme = defineTheme({
  name: 'alex',
  extends: yenyTheme,
  tokens: {
    '--color-accent': ['#0b6355', vivo],
    '--color-text-accent': ['#0b6355', vivo],
    '--color-icon-accent': ['#0b6355', vivo],
    '--color-background-muted': [suave, '#17524a'],
    '--color-background-yellow': [vivo, vivo],
  },
  onDark: {
    tokens: {
      '--color-accent': vivo,
      '--color-text-accent': vivo,
      '--color-icon-accent': vivo,
    },
  },
  components: {
    section: {'variant:suave': {backgroundColor: suave}},
    card: {
      'variant:suave': {backgroundColor: suave, borderColor: 'transparent'},
      'variant:vivo': {backgroundColor: vivo, borderColor: 'transparent'},
    },
  },
});
