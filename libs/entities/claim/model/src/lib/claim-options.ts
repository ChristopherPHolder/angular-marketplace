import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CLAIM_STATUSES = [
  {
    value: 'open',
    label: 'Open',
    tone: 'warning',
    next: ['waiting-for-seller', 'waiting-for-buyer', 'decided', 'withdrawn'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'waiting-for-seller',
    label: 'Waiting for the seller',
    tone: 'warning',
    next: ['waiting-for-buyer', 'escalated', 'decided'],
    isOpen: true,
    step: 'Ask the seller',
  },
  {
    value: 'waiting-for-buyer',
    label: 'Waiting for the buyer',
    tone: 'warning',
    next: ['waiting-for-seller', 'escalated', 'decided', 'withdrawn'],
    isOpen: true,
    step: 'Ask the buyer',
  },
  {
    value: 'escalated',
    label: 'We are looking into it',
    tone: 'danger',
    next: ['waiting-for-seller', 'waiting-for-buyer', 'decided'],
    isOpen: true,
    step: 'Ask us to decide',
  },
  {
    value: 'decided',
    label: 'Decided',
    tone: 'success',
    next: [],
    step: 'Decide',
  },
  {
    value: 'withdrawn',
    label: 'Withdrawn',
    tone: 'neutral',
    next: [],
    step: 'Withdraw',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type ClaimStatus = ChoiceIn<typeof CLAIM_STATUSES>;

export const CLAIM_REASON_OPTIONS = [
  { value: 'not-arrived', label: 'Not arrived', tone: 'warning' },
  { value: 'not-as-described', label: 'Not as described', tone: 'neutral' },
  { value: 'damaged', label: 'Damaged', tone: 'danger' },
  { value: 'changed-mind', label: 'Changed their mind', tone: 'neutral' },
  { value: 'unknown-payment', label: 'Unknown payment', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type ClaimReason = ChoiceIn<typeof CLAIM_REASON_OPTIONS>;

export const CLAIM_WISH_OPTIONS = [
  { value: 'refund', label: 'Money back', tone: 'neutral' },
  { value: 'partial-refund', label: 'Part of the money', tone: 'neutral' },
  { value: 'replacement', label: 'Another one', tone: 'neutral' },
  { value: 'repair', label: 'Repair', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ClaimWish = ChoiceIn<typeof CLAIM_WISH_OPTIONS>;
