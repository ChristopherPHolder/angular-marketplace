import type { Examples } from './examples';

/** One that worked every day, one nearly new, an old one, and one without papers. */
export const TRACTOR: Examples = {
  year: [2016, 2023, 2005, 2012],
  'operating-hours': [
    { value: 5_200, unit: 'h' },
    { value: 940, unit: 'h' },
    { value: 9_100, unit: 'h' },
    { value: 6_300, unit: 'h' },
  ],
  power: [
    { value: 140, unit: 'hp' },
    { value: 220, unit: 'hp' },
    { value: 85, unit: 'hp' },
    { value: 110, unit: 'hp' },
  ],
  weight: [
    { value: 6_100, unit: 'kg' },
    { value: 8_900, unit: 'kg' },
    { value: 3_700, unit: 'kg' },
    { value: 4_800, unit: 'kg' },
  ],
  consumption: [
    { value: 15.5, unit: 'l' },
    { value: 21, unit: 'l' },
    { value: 9.5, unit: 'l' },
    undefined,
  ],
  emissions: ['Fase IV', 'Fase V', undefined, 'Fase IIIB'],
  'works-widths': [
    { from: 2.5, to: 4 },
    { from: 3, to: 6 },
    { from: 1.8, to: 3 },
    undefined,
  ],
  'tyres-front': [55, 90, 25, undefined],
  'tyres-rear': [65, 90, 40, undefined],
  condition: ['Bueno', 'Muy bueno', 'Para reparar', 'Bueno'],
  equipment: [
    ['Cabina con aire', 'Asiento neumático', 'Contrapesos'],
    ['Cabina con aire', 'Asiento neumático', 'Guiado por satélite'],
    ['Pala frontal'],
    undefined,
  ],
  'service-book': [
    [
      '2025-11-08 | Cambio de aceite y filtros | 5120 | Taller Ribera',
      '2024-10-30 | Embrague nuevo | 4480 | Taller Ribera',
      '2022-03-14 | Cambio de aceite y filtros | 3350 | Agro Montes',
      '2020-02-19 | Bomba hidráulica reparada | 2210 | Agro Montes',
    ],
    ['2025-09-21 | Primera revisión | 510 | Concesionario oficial'],
    [
      '2025-05-02 | Junta de culata | 9040 | Hecho en casa',
      '2023-04-17 | Cuatro neumáticos usados | 8200 | Hecho en casa',
      '2019-06-11 | Motor abierto y repasado | 8650 | Taller del Llano',
    ],
    undefined,
  ],
  implements: [
    [
      'Arado de cuatro surcos | 1.6 | 22 | Hasta 30 cm de profundidad',
      'Sembradora | 3 | 7 | Con una válvula doble',
      'Empacadora redonda | 2.2 | 5 | A 540 vueltas',
    ],
    [
      'Grada rápida | 5 | 9 | A 14 km/h',
      'Sembradora neumática | 6 | 6 | Con guiado, sin marcas',
    ],
    ['Remolque de 8 toneladas | 2.4 | | Con freno hidráulico'],
    undefined,
  ],
};
