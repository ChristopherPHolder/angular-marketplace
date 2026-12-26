import { ourWord } from '@marketplace/core/sources/util';
import {
  Dispute,
  DisputeInput,
  fromOwnId,
  fromMinor,
  toMinor,
  fromAddress,
  toAddress,
  fromSeconds,
  toSeconds,
} from '@marketplace/sources/payment-provider/connection';
import type { Claim, ClaimDraft } from '@marketplace/entities/claim/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Claim['status'], string>> = {
  open: 'open',
  'waiting-for-seller': 'needs_response',
  'waiting-for-buyer': 'under_review',
  escalated: 'escalated',
  decided: 'closed',
  withdrawn: 'withdrawn',
};
const REASON_WORDS: Readonly<Record<Claim['reason'], string>> = {
  'not-arrived': 'product_not_received',
  'not-as-described': 'product_unacceptable',
  damaged: 'damaged',
  'changed-mind': 'changed_mind',
  'unknown-payment': 'fraudulent',
};
const WISH_WORDS: Readonly<Record<Claim['wish'], string>> = {
  refund: 'refund',
  'partial-refund': 'partial_refund',
  replacement: 'replacement',
  repair: 'repair',
};

/** Somebody wants their money back. As a claim of ours. */
export function toClaim(dispute: Dispute): Claim {
  return {
    id: fromOwnId(dispute.id),
    status: ourWord(STATUS_WORDS, dispute.status, 'open'),
    subject: dispute.subject,
    description: dispute.description,
    reason: ourWord(REASON_WORDS, dispute.reason, 'not-arrived'),
    wish: ourWord(WISH_WORDS, dispute.requested_outcome, 'refund'),
    orderId: dispute.order_ref,
    orderName: dispute.order_number,
    openedById: dispute.customer_id,
    openedByName: dispute.customer_name,
    amount: fromMinor(dispute.amount),
    evidence: dispute.evidence_files.map(fromAddress),
    decision: dispute.resolution ?? undefined,
    openedAt: fromSeconds(dispute.created),
    answerBy: fromSeconds(dispute.evidence_due_by),
  };
}

export function fromClaim(claim: ClaimDraft): DisputeInput {
  return {
    status: STATUS_WORDS[claim.status ?? 'open'],
    subject: claim.subject,
    description: claim.description,
    reason: REASON_WORDS[claim.reason],
    requested_outcome: WISH_WORDS[claim.wish],
    order_ref: claim.orderId,
    customer_id: claim.openedById,
    amount: toMinor(claim.amount),
    evidence_files: claim.evidence.map(toAddress),
    resolution: claim.decision ?? null,
    evidence_due_by: toSeconds(claim.answerBy),
  };
}
