/** What a market can choose about this widget. */
export interface ContractRenewalsOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONTRACT_RENEWALS_DEFAULTS: ContractRenewalsOptions = {
  title: 'Next renewal',
  link: 'Open the contract',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readContractRenewalsOptions(
  options: Partial<ContractRenewalsOptions> = {},
): ContractRenewalsOptions {
  return { ...CONTRACT_RENEWALS_DEFAULTS, ...options };
}
