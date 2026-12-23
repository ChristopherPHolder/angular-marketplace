/** What a market can choose about this widget. */
export interface FeePreviewOptions {
  readonly title: string;
  readonly price: number;
  readonly rate: number;
}

export const FEE_PREVIEW_DEFAULTS: FeePreviewOptions = {
  title: 'Fee preview',
  price: 200,
  rate: 9,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFeePreviewOptions(
  options: Partial<FeePreviewOptions> = {},
): FeePreviewOptions {
  const chosen = { ...FEE_PREVIEW_DEFAULTS, ...options };
  return {
    ...chosen,
    price: Math.min(100000, Math.max(1, chosen.price)),
    rate: Math.min(30, Math.max(0, chosen.rate)),
  };
}
