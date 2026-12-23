import type { Examples } from './examples';

/** A plough, a seed drill, a trailer and a baler. */
export const FARM_IMPLEMENT: Examples = {
  kind: ['Arados', 'Sembradoras', 'Remolques', 'Empacadoras'],
  'working-width': [
    { value: 1.6, unit: 'm' },
    { value: 3, unit: 'm' },
    { value: 2.4, unit: 'm' },
    { value: 2.2, unit: 'm' },
  ],
  'needs-power': [
    { value: 90, unit: 'hp' },
    { value: 80, unit: 'hp' },
    { value: 60, unit: 'hp' },
    { value: 75, unit: 'hp' },
  ],
  hitch: ['Tres puntos', 'Tres puntos', 'Arrastrado', 'Arrastrado'],
  fits: [
    [
      '90 | 130 | Categoría 2 | En suelo ligero, con cuatro cuerpos',
      '130 | 180 | Categoría 2, Categoría 3 | También en suelo pesado',
    ],
    [
      '80 | 110 | Categoría 2 | Con la tolva a medio llenar',
      '110 | 160 | Categoría 2, Categoría 3 | Con la tolva llena',
    ],
    ['60 | | | Con freno hidráulico'],
    ['75 | 150 | | Toma de fuerza a 540 vueltas'],
  ],
  weight: [
    { value: 980, unit: 'kg' },
    { value: 1_250, unit: 'kg' },
    { value: 2_100, unit: 'kg' },
    { value: 2_640, unit: 'kg' },
  ],
  transport: [
    { width: 175, height: 150, depth: 390, unit: 'cm' },
    { width: 300, height: 195, depth: 210, unit: 'cm' },
    { width: 240, height: 225, depth: 620, unit: 'cm' },
    { width: 248, height: 260, depth: 410, unit: 'cm' },
  ],
  wear: [45, 15, undefined, 70],
};
