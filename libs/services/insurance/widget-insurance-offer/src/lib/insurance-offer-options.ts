/** What a market can choose about this widget. */
export interface InsuranceOfferOptions {
  readonly title: string;
  /** Nobody insures what costs less. */
  readonly from: number;
}

export function readInsuranceOfferOptions(
  options: Partial<InsuranceOfferOptions> = {},
): InsuranceOfferOptions {
  return { title: 'Insure it as well', from: 100, ...options };
}
