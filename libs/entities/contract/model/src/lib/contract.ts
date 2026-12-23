import type { Money } from '@marketplace/toolkit/money';
import type { ContractKind, ContractStatus } from './contract-options';

/** One contract, whichever source it comes from. */
export interface Contract {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ContractStatus;
  readonly title: string;
  readonly number: string;
  readonly kind: ContractKind;
  readonly companyId: string;
  readonly companyName: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly value: Money;
  readonly startsAt: string;
  readonly endsAt: string;
  /** In days. */
  readonly noticeDays: number;
  readonly renews: boolean;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ContractDraft = Omit<
  Contract,
  'id' | 'number' | 'companyName' | 'ownerName' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: ContractStatus;
};
