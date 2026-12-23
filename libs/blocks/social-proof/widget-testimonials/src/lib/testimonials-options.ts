/** What a market can choose about this widget. */
export interface TestimonialsOptions {
  readonly title: string;
  readonly count: number;
  readonly least: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TESTIMONIALS_DEFAULTS: TestimonialsOptions = {
  title: 'In their words',
  count: 6,
  least: 4,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTestimonialsOptions(
  options: Partial<TestimonialsOptions> = {},
): TestimonialsOptions {
  const chosen = { ...TESTIMONIALS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(12, Math.max(1, chosen.count)),
    least: Math.min(5, Math.max(1, chosen.least)),
  };
}
