import type { ChoiceIn, KindChoice } from '@marketplace/core/kinds/util';

export const PRICE_PER_OPTIONS = [
  { value: 'once', label: 'Once', tone: 'neutral' },
  { value: 'hour', label: 'Hour', tone: 'neutral' },
  { value: 'night', label: 'Night', tone: 'neutral' },
  { value: 'week', label: 'Week', tone: 'neutral' },
  { value: 'month', label: 'Month', tone: 'neutral' },
  { value: 'year', label: 'Year', tone: 'neutral' },
  { value: 'kilogram', label: 'Kilogram', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type PricePer = ChoiceIn<typeof PRICE_PER_OPTIONS>;
