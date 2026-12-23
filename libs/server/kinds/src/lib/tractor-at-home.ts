import { ListingType } from '@marketplace/core/configuration/util';
import { attribute } from './parts';

/** The one somebody already works with, to know what goes with it. In Spanish. */
export const tractorAtHome: ListingType = {
  label: 'Tractor',
  attributes: [
    attribute('model', 'Marca y modelo', 'text', { required: true }),
    attribute('power', 'Potencia en CV', 'number', { required: true }),
    attribute('hitch', 'Enganche trasero', 'single-choice', {
      options: ['Categoría 1', 'Categoría 2', 'Categoría 3'],
    }),
  ],
};
