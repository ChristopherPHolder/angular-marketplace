import type { Examples } from './examples';

/** For a roof, for a balcony, for a camper, and one nobody measured. */
export const SOLAR_PANEL: Examples = {
  kind: ['Roof', 'Balcony', 'Camper', 'Garden'],
  peak: [
    { value: 2, unit: 'kW' },
    { value: 0.8, unit: 'kW' },
    { value: 0.4, unit: 'kW' },
    { value: 1.6, unit: 'kW' },
  ],
  output: [
    { value: 1_900, unit: 'kWh' },
    { value: 720, unit: 'kWh' },
    { value: 380, unit: 'kWh' },
    undefined,
  ],
  area: [
    { value: 9.4, unit: 'm²' },
    { value: 4, unit: 'm²' },
    { value: 2.1, unit: 'm²' },
    { value: 7.6, unit: 'm²' },
  ],
  efficiency: [22, 21, 19, 21],
  mounting: [
    { amount: 280, currency: 'EUR' },
    { amount: 0, currency: 'EUR' },
    undefined,
    undefined,
  ],
  battery: [true, false, false, undefined],
  included: [
    ['Inverter', 'Cables', 'Roof hooks', 'Meter', 'App'],
    ['Inverter', 'Cables'],
    ['Cables'],
    undefined,
  ],
};
