import { ourWord } from '@marketplace/core/sources/util';
import {
  Proposal,
  ProposalInput,
  fromOwnId,
  fromDecimal,
  toDecimal,
  fromFraction,
  toFraction,
  fromDay,
  toDay,
} from '@marketplace/sources/finance-provider/connection';
import type { Quote, QuoteDraft } from '@marketplace/entities/quote/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Quote['status'], string>> = {
  requested: 'SUBMITTED',
  offered: 'APPROVED',
  accepted: 'SIGNED',
  declined: 'DENIED',
  expired: 'LAPSED',
};
const KIND_WORDS: Readonly<Record<Quote['kind'], string>> = {
  loan: 'CREDIT',
  insurance: 'COVER',
  transport: 'TRANSPORT',
  inspection: 'INSPECTION',
  valuation: 'VALUATION',
  paperwork: 'PAPERWORK',
};

/** What a loan or an insurance would cost. As a quote of ours. */
export function toQuote(proposal: Proposal): Quote {
  return {
    id: fromOwnId(proposal.id),
    status: ourWord(STATUS_WORDS, proposal.status, 'requested'),
    title: proposal.product,
    provider: proposal.lender,
    kind: ourWord(KIND_WORDS, proposal.productType, 'loan'),
    customerId: proposal.applicantRef,
    customerName: proposal.applicantName,
    listingId: proposal.assetRef ?? undefined,
    listingName: proposal.assetName ?? undefined,
    total: fromDecimal(proposal.totalCost),
    monthly:
      proposal.instalment === null
        ? undefined
        : fromDecimal(proposal.instalment),
    interest:
      proposal.annualRate === null
        ? undefined
        : fromFraction(proposal.annualRate),
    months: proposal.termMonths ?? undefined,
    includes: proposal.benefits,
    conditions: proposal.termsText ?? undefined,
    createdAt: fromDay(proposal.createdOn),
    validUntil: fromDay(proposal.validThrough),
  };
}

export function fromQuote(quote: QuoteDraft): ProposalInput {
  return {
    status: STATUS_WORDS[quote.status ?? 'requested'],
    product: quote.title,
    lender: quote.provider,
    productType: KIND_WORDS[quote.kind],
    applicantRef: quote.customerId,
    assetRef: quote.listingId ?? null,
    totalCost: toDecimal(quote.total),
    instalment: quote.monthly === undefined ? null : toDecimal(quote.monthly),
    annualRate:
      quote.interest === undefined ? null : toFraction(quote.interest),
    termMonths: quote.months ?? null,
    benefits: quote.includes,
    termsText: quote.conditions ?? null,
    validThrough: toDay(quote.validUntil),
  };
}
