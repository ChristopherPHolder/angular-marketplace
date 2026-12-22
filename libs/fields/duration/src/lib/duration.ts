export type DurationUnit = 'min' | 'h' | 'day' | 'week' | 'month' | 'year';

export const DURATION_UNITS: readonly DurationUnit[] = [
  'min',
  'h',
  'day',
  'week',
  'month',
  'year',
];

/** How the browser calls them. */
const NAMES = {
  min: 'minute',
  h: 'hour',
  day: 'day',
  week: 'week',
  month: 'month',
  year: 'year',
};

/** A number in the unit of the attribute, which is minutes when it says nothing. */
export function readDuration(value: unknown): number | undefined {
  return typeof value === 'number' && value > 0 && Number.isFinite(value)
    ? value
    : undefined;
}

export function durationUnit(unit: string | undefined): DurationUnit {
  return DURATION_UNITS.find((one) => one === unit) ?? 'min';
}

/** 90 minutes are 1 hour and 30 minutes. Months have no fixed length, so they stay. */
export function writeDuration(
  value: number,
  unit: DurationUnit,
  language: string,
  length: 'long' | 'short',
): string {
  const write = (amount: number, name: DurationUnit) =>
    new Intl.NumberFormat(language, {
      style: 'unit',
      unit: NAMES[name],
      unitDisplay: length,
      maximumFractionDigits: 1,
    }).format(amount);
  if (unit !== 'min' && unit !== 'h') return write(value, unit);

  const minutes = Math.round(unit === 'h' ? value * 60 : value);
  if (minutes >= 2880 && minutes % 1440 === 0) {
    return write(minutes / 1440, 'day');
  }
  const [hours, rest] = [Math.floor(minutes / 60), minutes % 60];
  return [
    hours ? write(hours, 'h') : '',
    rest || !hours ? write(rest, 'min') : '',
  ]
    .filter(Boolean)
    .join(' ');
}
