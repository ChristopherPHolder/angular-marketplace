import { Schema } from 'effect';
import {
  numberBetween,
  oneOf,
  textUpTo,
  wholeBetween,
} from '@marketplace/server/http';
import {
  byName,
  currency,
  date,
  label,
  language,
  list,
  listed,
  path,
  place,
} from './parts';

const { Struct, optionalKey } = Schema;

const money = numberBetween(0, 1_000_000_000);
const share = numberBetween(0, 100);
const days = wholeBetween(0, 365);
const atLeast = (least: number) =>
  Schema.Int.check(Schema.isGreaterThanOrEqualTo(least));
const moreThanNothing = Schema.Finite.check(Schema.isGreaterThan(0));
const countries = list(
  Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)),
  250,
);

export const consent = Struct({
  purposes: optionalKey(
    list(oneOf(['measuring', 'suggestions', 'marketing']), 3),
  ),
  before: optionalKey(oneOf(['nothing', 'everything'])),
  version: optionalKey(atLeast(1)),
});

const fee = Struct({
  name: label(80),
  kinds: optionalKey(listed),
  ways: optionalKey(listed),
  from: optionalKey(money),
  percent: share,
  fixed: optionalKey(money),
  least: optionalKey(money),
  most: optionalKey(money),
});

const checkoutStep = Struct({
  name: label(60),
  asks: list(
    Struct({ name: textUpTo(60), required: optionalKey(Schema.Boolean) }),
    30,
  ),
});

export const selling = Struct({
  ways: optionalKey(
    byName(
      Struct({
        kinds: optionalKey(listed),
        days: optionalKey(days),
        least: optionalKey(share),
      }),
      10,
    ),
  ),
  fees: optionalKey(list(fee, 40)),
  currencies: optionalKey(list(currency, 40)),
  limits: optionalKey(
    Struct({
      lowestPrice: optionalKey(money),
      highestPrice: optionalKey(money),
      fewestPictures: optionalKey(wholeBetween(0, 20)),
      mostListings: optionalKey(wholeBetween(0, 1_000_000)),
      daysToSend: optionalKey(days),
      daysToReturn: optionalKey(days),
    }),
  ),
  asks: optionalKey(
    Struct({
      quantity: optionalKey(Schema.Boolean),
      versions: optionalKey(Schema.Boolean),
      shipping: optionalKey(Schema.Boolean),
    }),
  ),
  shops: optionalKey(
    Struct({
      review: optionalKey(Schema.Boolean),
      withAccount: optionalKey(Schema.Boolean),
    }),
  ),
  deadlines: optionalKey(
    byName(Struct({ days, then: oneOf(['remind', 'cancel', 'go-on']) }), 20),
  ),
  checkout: optionalKey(
    Struct({
      guests: optionalKey(Schema.Boolean),
      payments: optionalKey(list(textUpTo(60), 20)),
      steps: optionalKey(list(checkoutStep, 8)),
    }),
  ),
});

export const search = Struct({
  ranking: optionalKey(byName(numberBetween(0, 5), 20)),
  findsSold: optionalKey(Schema.Boolean),
  synonyms: optionalKey(
    list(
      Struct({
        words: list(textUpTo(60), 30),
        from: optionalKey(list(textUpTo(60), 30)),
      }),
      500,
    ),
  ),
  pinned: optionalKey(
    list(
      Struct({
        words: label(120),
        first: list(textUpTo(120), 20),
        hidden: optionalKey(list(textUpTo(120), 50)),
      }),
      200,
    ),
  ),
});

const legalDocument = Struct({
  name: path,
  title: label(120),
  texts: byName(textUpTo(60_000), 20),
  countries: optionalKey(countries),
  from: date,
  needsConsent: optionalKey(Schema.Boolean),
});
const legalNotice = Struct({
  name: path,
  text: label(600),
  at: oneOf(['listing', 'checkout', 'selling', 'footer']),
  countries: optionalKey(countries),
  kinds: optionalKey(listed),
});
export const legal = Struct({
  documents: optionalKey(list(legalDocument, 60)),
  notices: optionalKey(list(legalNotice, 60)),
});

export const addresses = Struct({
  domains: optionalKey(
    list(
      Struct({
        host: textUpTo(253).check(
          Schema.isPattern(/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/),
        ),
        language: optionalKey(language),
      }),
      20,
    ),
  ),
  // Never to another website: a market would send its visitors anywhere.
  redirects: optionalKey(list(Struct({ from: place, to: place }), 1000)),
});

/** Each step, on or off. What is left out is for the server to say. */
export const rendering = Struct({
  server: optionalKey(Schema.Boolean),
  streaming: optionalKey(Schema.Boolean),
  cache: optionalKey(Schema.Boolean),
  ahead: optionalKey(Schema.Literals(['data', 'code', 'nothing'])),
  // A week at most.
  mayBeOld: optionalKey(numberBetween(1, 10_080)),
});

const level = Struct({
  name: label(40),
  from: atLeast(0),
  perks: list(textUpTo(120), 12),
  factor: optionalKey(numberBetween(1, 10)),
});
const reward = Struct({
  id: path,
  name: label(80),
  text: optionalKey(textUpTo(300)),
  points: atLeast(1),
  kind: oneOf(['free-delivery', 'amount', 'percentage', 'gift']),
  value: optionalKey(moreThanNothing),
});
export const loyalty = Struct({
  pointsPerUnit: optionalKey(
    moreThanNothing.check(Schema.isLessThanOrEqualTo(1000)),
  ),
  validMonths: optionalKey(wholeBetween(1, 120)),
  levels: optionalKey(list(level, 6)),
  rewards: optionalKey(list(reward, 40)),
});
