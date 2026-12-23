import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, beside, shown, table } from './parts';

/** What a tractor pulls or carries. In Spanish, like the market that sells it. */
export const farmImplement: ListingType = {
  label: 'Aperos',
  attributes: [
    attribute('kind', 'Tipo', 'single-choice', {
      options: ['Arados', 'Sembradoras', 'Remolques', 'Empacadoras'],
      filter: 'list',
      onCard: true,
      required: true,
    }),
    attribute('working-width', 'Anchura de trabajo', 'measurement', {
      unit: 'm',
      filter: 'range',
      onCard: true,
    }),
    attribute('needs-power', 'Potencia necesaria', 'measurement', {
      unit: 'hp',
      filter: 'range',
    }),
    attribute('hitch', 'Enganche', 'single-choice', {
      options: ['Tres puntos', 'Arrastrado', 'Frontal'],
      filter: 'list',
    }),
    table('fits', 'Tractores con los que va', [
      { name: 'from', label: 'Desde', type: 'number', unit: 'CV' },
      { name: 'to', label: 'Hasta', type: 'number', unit: 'CV' },
      { name: 'hitch', label: 'Enganche trasero' },
      { name: 'note', label: 'A tener en cuenta' },
    ]),
    attribute('year', 'Año', 'number', {
      settings: { format: 'year' },
      filter: 'range',
    }),
    attribute('weight', 'Peso', 'measurement', { unit: 'kg' }),
    attribute('transport', 'Medidas en carretera', 'dimensions', {
      unit: 'cm',
    }),
    attribute('wear', 'Desgaste de las piezas de trabajo', 'number', {
      settings: { format: 'percent' },
    }),
    attribute('condition', 'Estado general', 'grade', {
      options: ['Nuevo', 'Muy bueno', 'Bueno', 'Para reparar'],
      filter: 'list',
      onCard: true,
    }),
    attribute('pickup', 'Recogida en', 'place'),
    attribute('manual', 'Manual de uso', 'file', { group: 'Papeles' }),
    attribute('model', 'Modelo en 3D', 'file', {
      settings: { models: true },
      group: 'Papeles',
    }),
  ],
  slots: {
    main: [
      below(
        shown('compatibility/fits-mine', {
          title: '¿Va con tu tractor?',
          kind: 'tractor',
          ranges: [{ from: 'from', to: 'to', fact: 'power' }],
        }),
      ),
      beside(
        shown('compatibility/space-check', {
          title: '¿Pasa por tu portón?',
          field: 'transport',
          place: 'El portón de la nave',
          goes: 'through',
          gap: 10,
        }),
        shown('scales/wear-meter', {
          title: 'Lo que le queda',
          parts: [
            {
              name: 'Piezas de trabajo',
              field: 'wear',
              fresh: 0,
              worn: 100,
              perYear: 18,
            },
          ],
        }),
      ),
    ],
  },
};
