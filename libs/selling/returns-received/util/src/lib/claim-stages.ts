import type { ClaimStatus } from '@marketplace/entities/claim/model';

/** Whose turn it is, in the words of the seller. */
export interface ClaimStage {
  /** In the address, such as `?stage=answer`. */
  readonly name: string;
  readonly label: string;
  readonly statuses: readonly ClaimStatus[];
}

export const CLAIM_STAGES: readonly ClaimStage[] = [
  {
    name: 'answer',
    label: 'Your turn',
    statuses: ['open', 'waiting-for-seller'],
  },
  {
    name: 'buyer',
    label: 'Waiting for the buyer',
    statuses: ['waiting-for-buyer'],
  },
  { name: 'us', label: 'With us', statuses: ['escalated'] },
  { name: 'over', label: 'Over', statuses: ['decided', 'withdrawn'] },
];

export function claimStatusesOf(name: string | undefined): string | undefined {
  return CLAIM_STAGES.find((one) => one.name === name)?.statuses.join();
}
