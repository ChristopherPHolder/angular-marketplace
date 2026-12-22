import type { Listing } from '@marketplace/entities/listing/model';
import type { QuoteDraft } from '@marketplace/entities/quote/model';
import { HttpError } from '@marketplace/server/http';
import {
  EXAMPLE_LENDERS,
  costOf,
  fitOf,
  fitWish,
  planLoan,
  toRepaymentWay,
} from '@marketplace/services/finance/util';
import {
  COVERS,
  EXCESSES,
  INSURED_KINDS,
  InsuranceChoice,
  WORTHS,
  priceOfCover,
} from '@marketplace/services/insurance/util';
import {
  PAPERWORK_JOBS,
  paperworkJob,
} from '@marketplace/services/paperwork/util';
import {
  CARRIAGE_SERVICES,
  TransportChoice,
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

interface OfferMaker {
  /** JSON schema of what somebody chose. Nothing else gets through. */
  readonly choice: object;
  readonly make: (choice: Choice, context: OfferContext) => MadeOffer;
}

const oneOf = (values: readonly (string | number)[]) => ({ enum: values });
const amount = (minimum: number, maximum: number) => ({
  type: 'number',
  minimum,
  maximum,
});
const yesNo = { type: 'boolean' };
const place = { type: 'string', maxLength: 200 };
const choiceOf = (properties: object) => ({
  type: 'object',
  required: Object.keys(properties),
  properties,
  additionalProperties: false,
});

/**
 * Who answers when somebody asks for an offer, and with what. The prices are
 * worked out here again, from what was chosen: a browser can say anything. A
 * client puts their own banks and insurers in their place.
 */
export const OFFER_MAKERS: Readonly<Record<string, OfferMaker>> = {
  loan: {
    choice: choiceOf({
      price: amount(1, 10_000_000),
      down: amount(0, 10_000_000),
      months: amount(1, 600),
      lender: oneOf(['', ...EXAMPLE_LENDERS.map(({ name }) => name)]),
      way: oneOf(['equal', 'falling', 'last-large']),
      extra: amount(0, 100_000),
      income: amount(0, 1_000_000),
      costs: amount(0, 1_000_000),
      loans: amount(0, 1_000_000),
    }),
    make(choice, { money }) {
      const wish = choice as unknown as Parameters<typeof planLoan>[0];
      const { chosen, loan, payments } = planLoan({
        ...fitWish(wish),
        lender: wish.lender,
        way: toRepaymentWay(wish.way),
        extra: wish.extra,
      });
      if (!chosen) {
        throw new HttpError(422, 'Nobody lends this much for that long');
      }
      const { monthly, total } = costOf(payments);
      const household = choice as unknown as Parameters<typeof fitOf>[1];
      const isTooMuch = fitOf(monthly, household) === 'too-much';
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
    },
  },
  insurance: {
    choice: choiceOf({
      cover: oneOf(COVERS.map(({ name }) => name)),
      kind: oneOf(INSURED_KINDS.map(({ value }) => value)),
      worth: amount(WORTHS.from, WORTHS.to),
      claims: amount(0, 20),
      excess: oneOf(EXCESSES.map((excess) => excess.amount)),
    }),
    make(choice, { money }) {
      const { cover, monthly, yearly } = priceOfCover(
        choice as unknown as InsuranceChoice,
      );
      return {
        status: 'offered',
        title: `${cover.name} cover`,
        provider: 'Calm Cover',
        total: money(yearly),
        monthly: money(monthly),
        months: 12,
        includes: cover.includes,
        conditions: choice['excess']
          ? 'You pay the first part of every damage yourself.'
          : undefined,
      };
    },
  },
  transport: {
    choice: {
      ...choiceOf({
        from: place,
        to: place,
        kilograms: amount(1, 40_000),
        canRoll: yesNo,
        hasStairs: yesNo,
        service: oneOf(CARRIAGE_SERVICES.map(({ id }) => id)),
        day: { type: 'string', pattern: '^(\\d{4}-\\d{2}-\\d{2})?$' },
      }),
    },
    make(choice, { money }) {
      const from = readPlace(String(choice['from']));
      const to = readPlace(String(choice['to']));
      if (!from || !to) throw new HttpError(422, 'We can’t find this place');
      const wanted = { ...choice, from, to } as unknown as TransportChoice;
      const price = priceOfTransport(wanted);
      if (!price) throw new HttpError(422, 'This is too heavy for the road');
      const { canRoll, hasStairs } = wanted;
      return {
        status: 'offered',
        title: carriageService(wanted.service).name,
        provider: 'Heavy Haul',
        total: money(price.total),
        includes: [
          'Loading and unloading',
          'Insurance on the way',
          ...(canRoll ? [] : ['A second person, or a crane']),
          ...(hasStairs ? ['Up and down the stairs'] : []),
        ],
      };
    },
  },
  valuation: {
    choice: choiceOf({}),
    make: (_, { money }) => ({
      status: 'offered',
      title: 'An expert has a look',
      provider: 'Quillstone Values',
      total: money(49),
      includes: ['A visit or a video call', 'A signed paper with the value'],
    }),
  },
  paperwork: {
    choice: choiceOf({ job: oneOf(PAPERWORK_JOBS.map(({ id }) => id)) }),
    make(choice, { money }) {
      const job = paperworkJob(String(choice['job']));
      return {
        status: 'offered',
        title: job.name,
        provider: 'Marrowby Desk',
        total: money(job.price),
        includes: ['Every form filled in', 'The fees of the office'],
      };
    },
  },
};
