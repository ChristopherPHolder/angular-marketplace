import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Quote } from '@marketplace/entities/quote/model';

/** Without what is worked out each time: names that follow from the rest. */
export type QuoteRecord = Omit<Quote, 'customerName' | 'listingName'>;

const SERVICES = [
  ['Loan', 'Fairlane Finance', 'loan', 0.8, ['Pay back early for free']],
  [
    'Full cover',
    'Calm Cover',
    'insurance',
    0.04,
    ['Theft', 'Breakage', 'Cancel any time'],
  ],
  ['Door to door', 'Heavy Haul', 'transport', 0.03, ['Pickup', 'Insurance']],
  [
    'Inspection on site',
    'Tarnwick Institute',
    'inspection',
    0.02,
    ['A written report', 'Pictures'],
  ],
  [
    'What it is worth',
    'Quillstone Values',
    'valuation',
    0.01,
    ['A written report'],
  ],
  ['All the paperwork', 'Marrowby Desk', 'paperwork', 0.01, ['Forms', 'Fees']],
] as const;

/** Quotes on the first day, the same ones every time the server starts. */
export function makeQuotes(
  demo: DemoMarket,
  chance: Chance,
): readonly QuoteRecord[] {
  return count(70, (number) => {
    const [title, provider, kind, share, includes] =
      SERVICES[number % SERVICES.length];
    const listing = chance.pick(demo.world.listings);
    const isLoan = kind === 'loan';
    const months = isLoan ? chance.between(1, 6) * 12 : undefined;
    const interest = isLoan ? chance.between(19, 79) / 10 : undefined;
    const total =
      Math.max(40, listing.price.amount * share) *
      (1 + ((interest ?? 0) / 100) * ((months ?? 0) / 24));
    const status = chance.weighted({
      offered: 5,
      requested: 2,
      accepted: 3,
      declined: 1,
      expired: 1,
    });
    const days =
      status === 'expired' ? chance.between(31, 60) : chance.mostlyLow(0.1, 20);
    return {
      id: `demo:${number}`,
      title: months ? `${title} over ${months} months` : title,
      provider,
      kind,
      status,
      customerId: demo.world.somebody(chance).id,
      listingId: listing.id,
      total: demo.money(total),
      monthly: months ? demo.money(total / months) : undefined,
      interest,
      months,
      includes: [...includes],
      conditions: isLoan ? 'Subject to a short check.' : undefined,
      createdAt: demo.at(-days),
      validUntil: demo.at(30 - days),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
