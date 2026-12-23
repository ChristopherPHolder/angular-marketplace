/** What a market can choose about this widget. */
export interface ContractsThatEndSoonOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONTRACTS_THAT_END_SOON_DEFAULTS: ContractsThatEndSoonOptions = {
  title: 'Next contract to end',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readContractsThatEndSoonOptions(
  options: Partial<ContractsThatEndSoonOptions> = {},
): ContractsThatEndSoonOptions {
  return { ...CONTRACTS_THAT_END_SOON_DEFAULTS, ...options };
}
