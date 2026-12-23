/** What a market can choose about this widget. */
export interface InspectionOfferOptions {
  readonly title: string;
  /** One of `INSPECTION_PLANS`, chosen when the page opens. */
  readonly plan: string;
}

export function readInspectionOfferOptions(
  options: Partial<InspectionOfferOptions> = {},
): InspectionOfferOptions {
  return { title: 'Have it looked at first', plan: 'check', ...options };
}
