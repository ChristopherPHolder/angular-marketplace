/** One line in the studio. */
export interface SupplierConcentrationStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface SupplierConcentrationOptions {
  readonly title: string;
  readonly steps: readonly SupplierConcentrationStep[];
}

export const SUPPLIER_CONCENTRATION_DEFAULTS: SupplierConcentrationOptions = {
  title: 'Looking at concentration',
  steps: [
    {
      title: 'Count the suppliers',
      text: 'Fewer than three is a risk.',
    },
    {
      title: 'Look at their share',
      text: 'One above half needs a second source.',
    },
    {
      title: 'Plan a change',
      text: 'Add it to the next category plan.',
    },
  ],
};

/** Fills the gaps. */
export function readSupplierConcentrationOptions(
  options: Partial<SupplierConcentrationOptions> = {},
): SupplierConcentrationOptions {
  return { ...SUPPLIER_CONCENTRATION_DEFAULTS, ...options };
}
