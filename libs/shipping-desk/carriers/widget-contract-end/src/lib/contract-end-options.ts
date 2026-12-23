/** What a market can choose about this widget. */
export interface ContractEndOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONTRACT_END_DEFAULTS: ContractEndOptions = {
  title: 'Next contract to end',
  link: 'Open the contract',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readContractEndOptions(
  options: Partial<ContractEndOptions> = {},
): ContractEndOptions {
  return { ...CONTRACT_END_DEFAULTS, ...options };
}
