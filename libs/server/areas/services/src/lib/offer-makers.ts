import { Effect, Schema, SchemaGetter } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import type { QuoteDraft } from '@marketplace/entities/quote/model';
import {
  Invalid,
  anyFields,
  numberBetween,
  oneOf,
  textUpTo,
} from '@marketplace/server/http';
import {
  EXAMPLE_LENDERS,
  costOf,
  fitOf,
  fitWish,
  planLoan,
} from '@marketplace/services/finance/util';
import {
  COVERS,
  EXCESSES,
  INSURED_KINDS,
  WORTHS,
  priceOfCover,
} from '@marketplace/services/insurance/util';
import {
  PAPERWORK_JOBS,
  paperworkJob,
} from '@marketplace/services/paperwork/util';
import {
  CARRIAGE_SERVICES,
  carriageService,
  priceOfTransport,
  readPlace,
} from '@marketplace/services/transport/util';
import { Money } from '@marketplace/toolkit/money';

export type Choice = Readonly<Record<string, string | number | boolean>>;

/** Everything about an offer that doesn't depend on who asks. */
export type MadeOffer = Omit<
  QuoteDraft,
  'customerId' | 'listingId' | 'validUntil' | 'kind'
>;

export interface OfferContext {
  readonly money: (amount: number) => Money;
  readonly listing: Listing | undefined;
}

export interface OfferMaker<Chosen> {
  /** What somebody chose. Nothing else gets through. */
  readonly choice: Schema.Codec<Chosen, unknown>;
  readonly make: (
    choice: Chosen,
    context: OfferContext,
  ) => Effect.Effect<MadeOffer, Invalid>;
}

const offerMaker = <Chosen extends Choice>(maker: OfferMaker<Chosen>) => maker;

const place = textUpTo(200);
/** There is nothing to choose, and whatever somebody sends stays out. */
const nothing = anyFields.pipe(
  Schema.decodeTo(Schema.Struct({}), {
    decode: SchemaGetter.transform(() => ({})),
    encode: SchemaGetter.transform(() => ({})),
  }),
);

/**
 * Who answers when somebody asks for an offer, and with what. The prices are
 * worked out here again, from what was chosen: a browser can say anything. A
 * client puts their own banks and insurers in their place.
 */
export const OFFER_MAKERS = {
  loan: offerMaker({
    choice: Schema.Struct({
      price: numberBetween(1, 10_000_000),
      down: numberBetween(0, 10_000_000),
      months: numberBetween(1, 600),
      lender: oneOf(['', ...EXAMPLE_LENDERS.map(({ name }) => name)]),
      way: oneOf(['equal', 'falling', 'last-large']),
      extra: numberBetween(0, 100_000),
      income: numberBetween(0, 1_000_000),
      costs: numberBetween(0, 1_000_000),
      loans: numberBetween(0, 1_000_000),
    }),
    make: Effect.fnUntraced(function* (choice, { money }) {
      const { chosen, loan, payments } = planLoan({
        ...choice,
        ...fitWish(choice),
      });
      if (!chosen) {
        return yield* new Invalid({
          message: 'Nobody lends this much for that long',
        });
      }
      const { monthly, total } = costOf(payments);
      const isTooMuch = fitOf(monthly, choice) === 'too-much';
      return {
        status: isTooMuch ? 'declined' : 'offered',
        title: 'Loan',
        provider: chosen.lender.name,
        total: money(total),
        monthly: money(monthly),
        interest: loan.interest,
        months: payments.length,
        includes: [chosen.lender.note],
        conditions: isTooMuch
          ? 'After this payment, almost nothing would be left of your month.'
          : 'The bank looks at your last three payslips before it pays.',
      };
    }),
  }),
  insurance: offerMaker({
    choice: Schema.Struct({
      cover: oneOf(COVERS.map(({ name }) => name)),
      kind: oneOf(INSURED_KINDS.map(({ value }) => value)),
      worth: numberBetween(WORTHS.from, WORTHS.to),
      claims: numberBetween(0, 20),
      excess: oneOf(EXCESSES.map((excess) => excess.amount)),
    }),
    make: (choice, { money }) => {
      const { cover, monthly, yearly } = priceOfCover(choice);
      return Effect.succeed({
        status: 'offered',
        title: `${cover.name} cover`,
        provider: 'Calm Cover',
        total: money(yearly),
        monthly: money(monthly),
        months: 12,
        includes: cover.includes,
        conditions: choice.excess
          ? 'You pay the first part of every damage yourself.'
          : undefined,
      });
    },
  }),
  transport: offerMaker({
    choice: Schema.Struct({
      from: place,
      to: place,
      kilograms: numberBetween(1, 40_000),
      canRoll: Schema.Boolean,
      hasStairs: Schema.Boolean,
      service: oneOf(CARRIAGE_SERVICES.map(({ id }) => id)),
      day: Schema.String.check(Schema.isPattern(/^(\d{4}-\d{2}-\d{2})?$/)),
    }),
    make: Effect.fnUntraced(function* (choice, { money }) {
      const from = readPlace(choice.from);
      const to = readPlace(choice.to);
      if (!from || !to) {
        return yield* new Invalid({ message: 'We can’t find this place' });
      }
      const price = priceOfTransport({ ...choice, from, to });
      if (!price) {
        return yield* new Invalid({
          message: 'This is too heavy for the road',
        });
      }
      const { canRoll, hasStairs, service } = choice;
      return {
        status: 'offered',
        title: carriageService(service).name,
        provider: 'Heavy Haul',
        total: money(price.total),
        includes: [
          'Loading and unloading',
          'Insurance on the way',
          ...(canRoll ? [] : ['A second person, or a crane']),
          ...(hasStairs ? ['Up and down the stairs'] : []),
        ],
      };
    }),
  }),
  valuation: offerMaker({
    choice: nothing,
    make: (_, { money }) =>
      Effect.succeed({
        status: 'offered',
        title: 'An expert has a look',
        provider: 'Quillstone Values',
        total: money(49),
        includes: ['A visit or a video call', 'A signed paper with the value'],
      }),
  }),
  paperwork: offerMaker({
    choice: Schema.Struct({ job: oneOf(PAPERWORK_JOBS.map(({ id }) => id)) }),
    make: (choice, { money }) => {
      const job = paperworkJob(choice.job);
      return Effect.succeed({
        status: 'offered',
        title: job.name,
        provider: 'Marrowby Desk',
        total: money(job.price),
        includes: ['Every form filled in', 'The fees of the office'],
      });
    },
  }),
};
