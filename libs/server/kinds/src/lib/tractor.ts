import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, beside, shown, table } from './parts';

/** In Spanish, like the market that sells them. */
export const tractor: ListingType = {
  label: 'Tractores',
  attributes: [
    attribute('brand', 'Marca', 'person-or-company', {
      settings: { who: 'brand' },
      filter: 'list',
      onCard: true,
    }),
    attribute('year', 'Año', 'number', {
      settings: { format: 'year' },
      filter: 'range',
      onCard: true,
      required: true,
    }),
    attribute('operating-hours', 'Horas de trabajo', 'measurement', {
      unit: 'h',
      filter: 'range',
      onCard: true,
      required: true,
    }),
    attribute('power', 'Potencia', 'measurement', {
      unit: 'hp',
      filter: 'range',
      onCard: true,
    }),
    attribute('drive', 'Tracción', 'single-choice', {
      options: ['Dos ruedas', 'Cuatro ruedas', 'Orugas'],
      filter: 'list',
    }),
    attribute('gearbox', 'Cambio', 'single-choice', {
      options: ['Manual', 'Automático', 'Continuo'],
      filter: 'list',
    }),
    attribute('fuel-tank', 'Depósito', 'measurement', { unit: 'l' }),
    attribute('consumption', 'Consumo por hora', 'measurement', { unit: 'l' }),
    attribute('emissions', 'Norma de emisiones', 'single-choice', {
      options: ['Fase V', 'Fase IV', 'Fase IIIB', 'Fase IIIA'],
      filter: 'list',
    }),
    attribute('weight', 'Peso', 'measurement', { unit: 'kg' }),
    attribute('dimensions', 'Medidas', 'dimensions', { unit: 'cm' }),
    attribute('works-widths', 'Anchura de apero', 'number-range', {
      unit: 'm',
    }),
    attribute('tyres-front', 'Dibujo de los neumáticos delanteros', 'number', {
      settings: { format: 'percent' },
      group: 'Estado',
    }),
    attribute('tyres-rear', 'Dibujo de los neumáticos traseros', 'number', {
      settings: { format: 'percent' },
      group: 'Estado',
    }),
    attribute('condition', 'Estado general', 'grade', {
      options: ['Nuevo', 'Muy bueno', 'Bueno', 'Para reparar'],
      filter: 'list',
      group: 'Estado',
    }),
    attribute('last-service', 'Última revisión', 'date', { group: 'Estado' }),
    table(
      'service-book',
      'Libro de mantenimiento',
      [
        { name: 'day', label: 'Día', type: 'date', required: true },
        { name: 'what', label: 'Trabajo', required: true },
        { name: 'hours', label: 'Horas', type: 'number', unit: 'h' },
        { name: 'who', label: 'Taller' },
      ],
      { group: 'Estado' },
    ),
    attribute('equipment', 'Equipamiento', 'multiple-choice', {
      options: [
        'Cabina con aire',
        'Asiento neumático',
        'Pala frontal',
        'Guiado por satélite',
        'Contrapesos',
      ],
      filter: 'list',
      group: 'Equipamiento',
    }),
    table(
      'implements',
      'Aperos con los que trabajó',
      [
        { name: 'what', label: 'Apero', required: true },
        { name: 'width', label: 'Anchura', type: 'number', unit: 'm' },
        { name: 'fuel', label: 'Gasto', type: 'number', unit: 'l/ha' },
        { name: 'note', label: 'A tener en cuenta' },
      ],
      { group: 'Equipamiento' },
    ),
    attribute('serial', 'Número de serie', 'text', {
      settings: { format: 'code' },
      group: 'Papeles',
    }),
    attribute('certificates', 'Certificados', 'certificate', {
      group: 'Papeles',
      options: ['Inspección técnica', 'Homologación'],
    }),
    attribute('dealer', 'Concesionario', 'person-or-company', {
      settings: { who: 'company' },
      group: 'Venta',
    }),
    attribute('phone', 'Teléfono', 'phone-number', { group: 'Venta' }),
  ],
  slots: {
    main: [
      below(
        shown('facts/headline-number', {
          numbers: [
            { field: 'operating-hours', usual: 4500, better: 'less' },
            { field: 'power', usual: 120 },
            { field: 'consumption', usual: 14, better: 'less' },
          ],
        }),
        shown('calculators/running-costs', {
          title: 'Lo que cuesta trabajar con él',
          asks: [
            {
              name: 'hours',
              label: 'Horas de trabajo al año',
              unit: 'h',
              standard: 500,
              min: 50,
              max: 2_000,
              step: 50,
            },
            {
              name: 'fuel',
              label: 'Un litro de gasóleo agrícola',
              unit: 'money',
              standard: 1.05,
              min: 0.5,
              max: 2.5,
              step: 0.05,
            },
          ],
          costs: [
            {
              name: 'Gasóleo',
              field: 'consumption',
              usual: 14,
              uses: 'hours',
              priceFrom: 'fuel',
            },
            { name: 'Aceite y filtros', amount: 380, uses: 'hours', per: 500 },
            { name: 'Neumáticos', amount: 3_600, uses: 'hours', per: 4_000 },
            { name: 'Seguro', amount: 340 },
          ],
          losesEachYear: 9,
          note: 'El seguro y el taller son lo que paga la mayoría. Los tuyos pueden ser otros.',
        }),
      ),
      beside(
        shown('scales/wear-meter', {
          title: 'Lo que le queda',
          parts: [
            {
              name: 'Neumáticos delanteros',
              field: 'tyres-front',
              fresh: 100,
              worn: 15,
              perYear: 14,
            },
            {
              name: 'Neumáticos traseros',
              field: 'tyres-rear',
              fresh: 100,
              worn: 15,
              perYear: 10,
            },
            {
              name: 'Motor, hasta la gran revisión',
              field: 'operating-hours',
              fresh: 0,
              worn: 10_000,
              perYear: 600,
            },
          ],
        }),
        shown('scales/class-label', {
          title: 'Lo que echa al aire',
          fields: ['emissions'],
          classes: [
            { name: 'Fase V', means: 'La más limpia. Entra en todas partes' },
            { name: 'Fase IV', means: 'Con filtro y AdBlue' },
            { name: 'Fase IIIB', means: 'Con filtro de partículas' },
            {
              name: 'Fase IIIA',
              means: 'No entra en zonas de bajas emisiones',
            },
          ],
        }),
      ),
      below(
        shown('records/dated-log', {
          title: 'Libro de mantenimiento',
          field: 'service-book',
          gapMonths: 18,
          grows: true,
        }),
      ),
      beside(
        shown('scales/suitable-range', {
          title: 'Aperos que puede con comodidad',
          field: 'works-widths',
          from: 0,
          to: 9,
          unit: 'm',
          asks: true,
          question: 'Anchura de tu apero',
        }),
        shown('labels/feature-tags', {
          title: 'Equipamiento',
          field: 'equipment',
        }),
      ),
      below(
        shown('records/entry-table', {
          title: 'Aperos con los que trabajó',
          field: 'implements',
        }),
      ),
    ],
  },
};
