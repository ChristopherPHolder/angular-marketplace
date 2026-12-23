/** What a market can choose about this widget. */
export interface OffContractWarningOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const OFF_CONTRACT_WARNING_DEFAULTS: OffContractWarningOptions = {
  title: 'This is not on contract',
  text: 'What you picked has no agreed price. Look for it in a catalog first.',
  link: 'Open the catalogs',
  path: 'procurement/hosted-catalogs',
  canClose: true,
};

/** Fills the gaps. */
export function readOffContractWarningOptions(
  options: Partial<OffContractWarningOptions> = {},
): OffContractWarningOptions {
  return { ...OFF_CONTRACT_WARNING_DEFAULTS, ...options };
}
