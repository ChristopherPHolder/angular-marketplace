/** One of a few offers to choose from. */
export interface OfferedPlan {
  readonly name: string;
  /** In the currency of the market. */
  readonly price: number;
  readonly text: string;
  /** What is in it, with semicolons between. */
  readonly includes: string;
}

export function partsOfPlan({ includes }: OfferedPlan): readonly string[] {
  return includes.split(';').map((one) => one.trim());
}
