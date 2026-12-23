import type { Examples } from './examples';

/** A petrol car, a nearly new electric one, a diesel estate, and one that says little. */
export const CAR: Examples = {
  year: [2017, 2023, 2013, 2019],
  mileage: [
    { value: 84_000, unit: 'km' },
    { value: 21_500, unit: 'km' },
    { value: 176_000, unit: 'km' },
    { value: 63_000, unit: 'km' },
  ],
  engine: ['Petrol', 'Electricity', 'Diesel', 'Petrol'],
  power: [
    { value: 95, unit: 'hp' },
    { value: 170, unit: 'hp' },
    { value: 140, unit: 'hp' },
    { value: 110, unit: 'hp' },
  ],
  gearbox: ['Manual', 'Automatic', 'Manual', 'Manual'],
  body: ['Small car', 'Hatchback', 'Estate', 'Van'],
  seats: [5, 5, 5, 7],
  boot: [
    { value: 270, unit: 'l' },
    { value: 385, unit: 'l' },
    { value: 605, unit: 'l' },
    undefined,
  ],
  dimensions: [
    { width: 174, height: 147, depth: 404, unit: 'cm' },
    { width: 181, height: 157, depth: 426, unit: 'cm' },
    { width: 183, height: 151, depth: 477, unit: 'cm' },
    undefined,
  ],
  'fuel-use': [
    { value: 5.6, unit: 'l' },
    undefined,
    { value: 5.1, unit: 'l' },
    { value: 7.8, unit: 'l' },
  ],
  'power-use': [undefined, { value: 16.4, unit: 'kWh' }, undefined, undefined],
  tank: [
    { value: 45, unit: 'l' },
    undefined,
    { value: 66, unit: 'l' },
    undefined,
  ],
  range: [undefined, { value: 410, unit: 'km' }, undefined, undefined],
  tax: [
    { amount: 92, currency: 'EUR' },
    undefined,
    { amount: 268, currency: 'EUR' },
    undefined,
  ],
  emissions: ['Euro 6', undefined, 'Euro 5', 'Euro 6'],
  tyres: [
    { value: 4.6, unit: 'mm' },
    { value: 6.9, unit: 'mm' },
    { value: 2.4, unit: 'mm' },
    undefined,
  ],
  'battery-health': [undefined, 97, undefined, undefined],
  owners: [2, 1, 3, undefined],
  'service-book': [
    [
      '2025-09-12 | Oil and filters | 79800 | Lindner Garage',
      '2024-08-30 | Brakes in front, inspection | 68100 | Lindner Garage',
      '2023-09-04 | Oil and filters | 57300 | Lindner Garage',
    ],
    ['2025-06-20 | First service | 15100 | Voltwerk'],
    [
      '2025-10-02 | Timing belt and water pump | 171400 | Kessel and Daughter',
      '2023-02-14 | Clutch | 139900 | Kessel and Daughter',
      '2022-01-25 | Oil and filters | 124000 | Self made',
    ],
    undefined,
  ],
  equipment: [
    ['Air conditioning', 'Parking sensors'],
    ['Air conditioning', 'Heated seats', 'Parking sensors'],
    ['Air conditioning', 'Tow bar', 'Roof rails', 'Winter tyres'],
    undefined,
  ],
};
