/** What a market can choose about this widget. */
export interface NextWaveOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_WAVE_DEFAULTS: NextWaveOptions = {
  title: 'Next markdown wave',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextWaveOptions(
  options: Partial<NextWaveOptions> = {},
): NextWaveOptions {
  return { ...NEXT_WAVE_DEFAULTS, ...options };
}
