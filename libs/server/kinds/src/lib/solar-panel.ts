import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, beside, shown } from './parts';

/** Power from a roof or a balcony. What counts is when it has paid for itself. */
export const solarPanel: ListingType = {
  label: 'Solar panels',
  attributes: [
    attribute('kind', 'For', 'single-choice', {
      options: ['Roof', 'Balcony', 'Garden', 'Camper'],
      filter: 'list',
      onCard: true,
      required: true,
    }),
    attribute('peak', 'Peak power', 'measurement', {
      unit: 'kW',
      filter: 'range',
      onCard: true,
      required: true,
    }),
    attribute('output', 'Power in a year', 'measurement', {
      unit: 'kWh',
      onCard: true,
    }),
    attribute('area', 'Area it takes', 'measurement', { unit: 'm²' }),
    attribute('efficiency', 'Efficiency', 'number', {
      settings: { format: 'percent' },
      filter: 'range',
    }),
    attribute('mounting', 'Mounting it costs about', 'price'),
    attribute('warranty', 'Warranty', 'duration', { unit: 'years' }),
    attribute('battery', 'Comes with a battery', 'yes-or-no', {
      filter: 'yes-no',
    }),
    attribute('certificates', 'Certificates', 'certificate', {
      options: ['Electrical safety', 'Hail resistance', 'Fire class A'],
    }),
    attribute('included', 'In the box', 'multiple-choice', {
      options: ['Inverter', 'Cables', 'Roof hooks', 'Meter', 'App'],
    }),
  ],
  slots: {
    main: [
      below(
        shown('calculators/return-on-investment', {
          asks: [
            {
              name: 'electricity',
              label: 'A kWh costs',
              unit: 'money',
              standard: 0.3,
              min: 0.05,
              max: 1,
              step: 0.01,
            },
            {
              name: 'at-home',
              label: 'What you use yourself',
              unit: '%',
              standard: 60,
              min: 10,
              max: 100,
              step: 5,
            },
          ],
          earns: [
            {
              name: 'Power you don’t buy',
              field: 'output',
              uses: 'at-home',
              per: 100,
              priceFrom: 'electricity',
            },
          ],
          costs: [{ name: 'Insurance and care', amount: 12 }],
          onceField: 'mounting',
          lessEachYear: 0.5,
          years: 20,
          note: 'Without what you get for power you feed in. Every year the panels make half a percent less.',
        }),
      ),
      beside(
        shown('checklists/what-is-included', {
          title: 'In the box',
          expected: ['Inverter', 'Cables', 'Meter'],
        }),
      ),
    ],
  },
};
