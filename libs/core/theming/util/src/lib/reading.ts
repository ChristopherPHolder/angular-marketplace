/** How somebody reads best, whatever the market looks like. */
export interface Reading {
  readonly textSize: (typeof TEXT_SIZES)[number]['value'];
  /** Darker grey and clear borders. */
  readonly strongContrast: boolean;
  /** Nothing moves by itself, also when the device doesn't ask for it. */
  readonly calm: boolean;
  /** Links are underlined everywhere, not only within a text. */
  readonly underlinedLinks: boolean;
  /** How close things stand together. It follows the person, not the device. */
  readonly density: 'comfortable' | 'compact';
}

export const TEXT_SIZES = [
  { value: 'small', label: 'Small', percent: 90 },
  { value: 'usual', label: 'Usual', percent: 100 },
  { value: 'large', label: 'Large', percent: 115 },
  { value: 'very-large', label: 'Very large', percent: 135 },
] as const;

export const USUAL_READING: Reading = {
  textSize: 'usual',
  strongContrast: false,
  calm: false,
  underlinedLinks: false,
  density: 'comfortable',
};

/** Makes sense of what a browser kept, also from an older version. */
export function readReading(kept: unknown): Reading {
  const known = (typeof kept === 'object' && kept ? kept : {}) as Partial<
    Record<keyof Reading, unknown>
  >;
  return {
    textSize:
      TEXT_SIZES.find(({ value }) => value === known.textSize)?.value ??
      USUAL_READING.textSize,
    strongContrast: known.strongContrast === true,
    calm: known.calm === true,
    underlinedLinks: known.underlinedLinks === true,
    density: known.density === 'compact' ? 'compact' : 'comfortable',
  };
}

/**
 * A stylesheet for after the one of the market, so it wins. Nothing when
 * somebody reads the usual way. It works with the market's own colors: a chosen
 * black could lie on a dark background.
 */
export function readingToCss(reading: Reading): string {
  const { percent } =
    TEXT_SIZES.find(({ value }) => value === reading.textSize) ?? TEXT_SIZES[1];
  const root = [
    ...(percent === 100 ? [] : [`font-size:${percent}%`]),
    ...(reading.strongContrast
      ? [
          '--color-text-muted:var(--color-text)',
          '--color-border:color-mix(in srgb,var(--color-text) 65%,var(--color-background))',
        ]
      : []),
    ...(reading.calm ? ['--motion:0s', 'scroll-behavior:auto'] : []),
    ...(reading.density === 'compact' ? ['--space:3px'] : []),
  ];
  return [
    ...(root.length ? [`:root:root{${root.join(';')}}`] : []),
    ...(reading.calm
      ? ['*,::before,::after{animation-duration:0s!important}']
      : []),
    ...(reading.underlinedLinks
      ? ['a[href]{text-decoration:underline!important}']
      : []),
  ].join('');
}
