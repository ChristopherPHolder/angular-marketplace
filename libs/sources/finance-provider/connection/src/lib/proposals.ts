import type { Book } from '@marketplace/sources/made-up/stand-in';

import { optional } from '@marketplace/sources/made-up/stand-in';
import { Decimal, toDecimal, toFraction, toDay } from './formats';

/** What a loan or an insurance would cost. */
export interface Proposal {
  readonly id: string;
  readonly status: string;
  readonly product: string;
  readonly lender: string;
  readonly productType: string;
  readonly applicantRef: string;
  readonly applicantName: string;
  readonly assetRef: string | null;
  readonly assetName: string | null;
  readonly totalCost: Decimal;
  readonly instalment: Decimal | null;
  readonly annualRate: number | null;
  readonly termMonths: number | null;
  readonly benefits: readonly string[];
  readonly termsText: string | null;
  readonly createdOn: string;
  readonly validThrough: string;
}

/** What can be said about one. The rest is up to them. */
export type ProposalInput = Omit<
  Proposal,
  'id' | 'applicantName' | 'assetName' | 'createdOn'
>;

/** What is there on the first day. */
export function firstProposals({
  world,
  chance,
  at,
  money,
}: Book): readonly Proposal[] {
  return Array.from({ length: 50 }, (_, index) => index).map((_, index) => {
    const isLoan = index % 3 !== 0;
    const listing = chance.pick(world.listings);
    const months = chance.between(1, 6) * 12;
    const rate = chance.between(19, 79) / 10;
    // Somebody who pays back every month owes about half of it on average.
    const total = isLoan
      ? listing.price.amount * (1 + ((rate / 100) * months) / 24)
      : Math.max(12, listing.price.amount * 0.04);
    const customerId = world.somebody(chance).id;
    const listingId = listing.id;
    return {
      id: `FP-${index + 1}`,
      status: chance.weighted({
        APPROVED: 5,
        SUBMITTED: 2,
        SIGNED: 3,
        DENIED: 1,
      }),
      product: isLoan ? `Loan over ${months} months` : 'Full cover for a year',
      lender: isLoan ? 'Fairlane Finance' : 'Calm Cover',
      productType: isLoan ? 'CREDIT' : 'COVER',
      applicantRef: customerId,
      applicantName: world.nameOf('user', customerId) ?? '',
      assetRef: listingId ? listingId : null,
      assetName: listingId ? (world.nameOf('listing', listingId) ?? '') : null,
      totalCost: toDecimal(money(total)),
      instalment: optional(isLoan ? money(total / months) : undefined, (it) =>
        toDecimal(it),
      ),
      annualRate: optional(isLoan ? rate : undefined, (it) => toFraction(it)),
      termMonths: optional(isLoan ? months : undefined, (it) => it),
      benefits: isLoan
        ? ['Pay back early for free']
        : ['Theft', 'Breakage', 'Cancel any time'],
      termsText: optional(
        isLoan ? 'Subject to a short check.' : undefined,
        (it) => it,
      ),
      createdOn: toDay(at(-chance.mostlyLow(0, 20))),
      validThrough: toDay(at(chance.between(1, 30))),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newProposal(
  input: ProposalInput,
  id: string,
  { world, at }: Book,
): Proposal {
  return {
    applicantName:
      world.nameOf('user', input.applicantRef) ?? input.applicantRef,
    assetName: input.assetRef
      ? (world.nameOf('listing', input.assetRef) ?? input.assetRef)
      : null,
    createdOn: toDay(at(0)),
    ...input,
    id,
  };
}
