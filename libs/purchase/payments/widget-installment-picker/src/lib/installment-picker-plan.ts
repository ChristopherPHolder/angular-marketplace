/** One way to pay in parts, at the price of today. */
export interface InstallmentPickerPlan {
  readonly name: string;
  readonly price: number;
  readonly text: string;
  readonly includes: string;
}
