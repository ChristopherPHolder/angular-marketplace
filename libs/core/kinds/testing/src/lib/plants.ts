import { Service } from '@angular/core';
import { KindViews, Thing, describeKind } from '@marketplace/core/kinds/util';
import type { Money } from '@marketplace/toolkit/money';
import { daysFromStart, euros, motherOf, pick } from './believable';
import { KindRepositoryFake } from './kind-repository-fake';

/** Something to test with what all kinds of things share. */
export interface Plant extends Thing {
  readonly status: 'growing' | 'ready' | 'sold';
  readonly name: string;
  readonly gardenerId: string;
  readonly gardenerName: string;
  readonly price: Money;
  readonly light: 'sun' | 'shade';
  readonly height: number;
  readonly plantedAt: string;
  readonly care?: string;
  readonly note?: string;
}

export const PLANT_KIND = describeKind<Plant>({
  name: 'plant',
  plural: 'plants',
  label: 'Plant',
  labelMany: 'Plants',
  icon: 'gift',
  title: 'name',
  sort: 'name',
  search: ['name', 'gardenerName'],
  statuses: [
    {
      value: 'growing',
      label: 'Growing',
      tone: 'neutral',
      next: ['ready'],
      isOpen: true,
    },
    {
      value: 'ready',
      label: 'Ready',
      tone: 'success',
      next: ['growing', 'sold'],
      isOpen: true,
      step: 'Put on sale',
    },
    {
      value: 'sold',
      label: 'Sold',
      tone: 'primary',
      next: [],
      isFinal: true,
    },
  ],
  way: ['growing', 'ready', 'sold'],
  look: {
    amount: 'price',
    facts: ['price', 'light', 'height'],
    subtitle: 'gardenerName',
    text: 'care',
    moment: 'plantedAt',
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'gardenerId',
      label: 'Gardener',
      kind: 'reference',
      to: 'user',
      nameField: 'gardenerName',
      isOwner: true,
    },
    { name: 'price', label: 'Price', kind: 'money' },
    {
      name: 'light',
      label: 'Light',
      kind: 'choice',
      options: [
        { value: 'sun', label: 'Full sun', tone: 'warning' },
        { value: 'shade', label: 'Shade', tone: 'neutral' },
      ],
    },
    { name: 'height', label: 'Height', kind: 'number', unit: 'centimeter' },
    { name: 'plantedAt', label: 'Planted', kind: 'date', system: true },
    { name: 'care', label: 'Care', kind: 'long-text', optional: true },
    {
      name: 'note',
      label: 'Note',
      kind: 'text',
      optional: true,
      isInternal: true,
    },
  ],
});

export const PLANT_VIEWS: KindViews<Plant> = { kind: PLANT_KIND };

export const plantMother = motherOf<Plant>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['growing', 'ready', 'sold'] as const, n),
  name: pick(['Aloe', 'Basil', 'Cactus', 'Dahlia', 'Echeveria', 'Fern'], n),
  gardenerId: `demo:${(n % 2) + 1}`,
  gardenerName: pick(['Ada Field', 'Milo Brandt'], n),
  price: euros(10 + n),
  light: pick(['sun', 'shade'] as const, n),
  height: 20 + n,
  plantedAt: daysFromStart(-n),
  care: 'Water it once a week.',
}));

@Service()
export class PlantRepositoryFake extends KindRepositoryFake<
  Plant,
  Partial<Plant>
> {
  readonly kind = PLANT_KIND;
  protected readonly mother = plantMother;
}
