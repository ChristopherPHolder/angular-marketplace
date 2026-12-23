import type { PolicyArea, PolicyStatus } from './policy-options';

/** One policy, whichever source it comes from. */
export interface Policy {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: PolicyStatus;
  readonly title: string;
  readonly area: PolicyArea;
  readonly summary: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly version: number;
  readonly effectiveAt: string;
  readonly reviewAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type PolicyDraft = Omit<
  Policy,
  'id' | 'ownerName' | 'version' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: PolicyStatus;
};
