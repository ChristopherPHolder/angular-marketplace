/** What a market can choose about this widget. */
export interface ResaleValueOptions {
  readonly title: string;
  readonly price: number;
  readonly share: number;
  readonly parts: number;
  readonly hours: number;
  readonly rate: number;
}

export const RESALE_VALUE_DEFAULTS: ResaleValueOptions = {
  title: 'What is it worth after the repair?',
  price: 600,
  share: 55,
  parts: 40,
  hours: 1.5,
  rate: 45,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readResaleValueOptions(
  options: Partial<ResaleValueOptions> = {},
): ResaleValueOptions {
  const chosen = { ...RESALE_VALUE_DEFAULTS, ...options };
  return {
    ...chosen,
    price: Math.min(5000, Math.max(20, chosen.price)),
    share: Math.min(90, Math.max(10, chosen.share)),
    parts: Math.min(1000, Math.max(0, chosen.parts)),
    hours: Math.min(20, Math.max(0, chosen.hours)),
    rate: Math.min(150, Math.max(10, chosen.rate)),
  };
}
