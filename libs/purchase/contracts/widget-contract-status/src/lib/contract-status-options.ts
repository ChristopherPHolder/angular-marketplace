/** What a market can choose about this widget. */
export interface ContractStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONTRACT_STATUS_DEFAULTS: ContractStatusOptions = {
  title: 'Your contract',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readContractStatusOptions(
  options: Partial<ContractStatusOptions> = {},
): ContractStatusOptions {
  return { ...CONTRACT_STATUS_DEFAULTS, ...options };
}
