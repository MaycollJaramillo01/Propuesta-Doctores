import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

export const colorModes = ['light'];

// Verde de Cluster Media y el amarillo de la blusa de la Dra. Maldonado.
const oscuro = '#0f3f38';
const suave = '#d3e7db';
const vivo = '#f6dc85';
const tinta = '#142f2d';

export const yenyTheme = defineTheme({
  name: 'yeny',
  extends: neutralTheme,
  typography: {
    scale: {base: 17, ratio: 1.2},
    body: {family: 'DM Sans', fallbacks: 'system-ui, sans-serif'},
    heading: {family: 'DM Sans', fallbacks: 'system-ui, sans-serif'},
  },
  radius: {base: 4, multiplier: 2},
  localTokens: {
    '--ritmo': 'clamp(4.5rem, 8.5vw, 7.75rem)',
    '--orilla': 'clamp(1.25rem, 5vw, 5rem)',
  },
  tokens: {
    '--color-accent': ['#0b6355', vivo],
    '--color-on-accent': ['#ffffff', tinta],
    '--color-text-accent': ['#0b6355', vivo],
    '--color-text-primary': [tinta, '#ffffff'],
    '--color-text-secondary': ['#45605b', '#cfe0d8'],
    '--color-icon-primary': [tinta, '#ffffff'],
    '--color-icon-accent': ['#0b6355', vivo],
    '--color-background-body': ['#ffffff', oscuro],
    '--color-background-surface': ['#ffffff', oscuro],
    '--color-background-card': ['#ffffff', '#17524a'],
    '--color-background-muted': [suave, '#17524a'],
    '--color-border': ['#cfdcd6', '#2f6a60'],
    '--color-background-yellow': [vivo, vivo],
    '--text-display-1-size': 'clamp(3.1rem, 6.7vw, 6.4rem)',
    '--text-display-1-leading': '0.96',
    '--text-display-1-weight': '600',
    '--text-display-2-size': 'clamp(2.2rem, 4.5vw, 4.1rem)',
    '--text-display-2-leading': '1.04',
    '--text-display-2-weight': '600',
    '--text-display-3-size': 'clamp(1.4rem, 2.1vw, 1.9rem)',
    '--text-display-3-leading': '1.28',
    '--text-display-3-weight': '500',
    '--text-body-leading': '1.6',
    '--text-large-weight': '500',
    '--text-large-leading': '1.4',
    '--radius-page': 'clamp(1.5rem, 3vw, 2.5rem)',
    '--size-element-sm': '2.25rem',
    '--size-element-md': '2.75rem',
    '--size-element-lg': '3.25rem',
  },
  onDark: {
    tokens: {
      '--color-accent': vivo,
      '--color-on-accent': tinta,
      '--color-text-accent': vivo,
      '--color-icon-accent': vivo,
    },
  },
  components: {
    heading: {
      'type:display-1': {letterSpacing: '-0.045em'},
      'type:display-2': {letterSpacing: '-0.035em'},
      'type:display-3': {letterSpacing: '-0.02em'},
    },
    text: {'type:display-3': {letterSpacing: '-0.015em'}},
    button: {
      base: {borderRadius: '9999px'},
      'size:lg': {paddingInline: '1.6rem'},
      'variant:secondary': {backgroundColor: 'var(--color-background-surface)'},
    },
    section: {
      'variant:oscuro': {backgroundColor: oscuro},
      'variant:suave': {backgroundColor: suave},
    },
    card: {
      'variant:oscuro': {backgroundColor: oscuro, borderColor: 'transparent'},
      'variant:suave': {backgroundColor: suave, borderColor: 'transparent'},
      'variant:vivo': {backgroundColor: vivo, borderColor: 'transparent'},
    },
  },
});
