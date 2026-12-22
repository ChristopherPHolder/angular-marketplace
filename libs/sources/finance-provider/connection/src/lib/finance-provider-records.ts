import type { Proposal, ProposalInput } from './proposals';
import type { Advance } from './advances';

/** What can be asked for, by its name in their addresses. */
export interface FinanceProviderRecords {
  readonly proposals: Proposal;
  readonly advances: Advance;
}
export type FinanceProviderResource = keyof FinanceProviderRecords;

/** What can be made and changed. */
export interface FinanceProviderInputs {
  readonly proposals: ProposalInput;
}
