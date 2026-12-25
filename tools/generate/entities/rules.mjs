/**
 * What is special about each entity, beyond its statuses: plain functions that
 * pages, sources and tests share. `tests` can use `create(changes?)`.
 */
import { COMPANY_RULES } from '../company/rules.mjs';
import { EVENTS_RULES } from '../events/rules.mjs';
import { MARKETING_RULES } from '../marketing/rules.mjs';
import { CONTENT_RULES } from '../content/rules.mjs';
import { PLATFORM_RULES } from '../platform/rules.mjs';
import { FINANCE_AUCTION_RULES } from '../finance-auctions/rules.mjs';
import { FLEET_STAFF_RULES } from '../fleet-staff/rules.mjs';
import { PLANNED_RULES } from '../planned/rules.mjs';

const MONEY = `import type { Money } from '@marketplace/toolkit/money';`;

export const RULES = {
  user: {
    exports: ['firstNameOf', 'isUserOnline'],
    code: `
const ONLINE_FOR = 5 * 60_000;

/** Somebody who did something in the last five minutes. */
export function isUserOnline({ lastSeenAt }: User, now = new Date()): boolean {
  return lastSeenAt !== undefined && now.getTime() - Date.parse(lastSeenAt) < ONLINE_FOR;
}

/** For a greeting. */
export function firstNameOf({ name }: User): string {
  return name.trim().split(/\\s+/)[0];
}`,
    tests: `
  it('counts somebody as online for five minutes', () => {
    const user = create({ lastSeenAt: '2026-03-09T12:00:00Z' });

    expect(isUserOnline(user, new Date('2026-03-09T12:04:00Z'))).toBe(true);
    expect(isUserOnline(user, new Date('2026-03-09T12:06:00Z'))).toBe(false);
    expect(isUserOnline(create())).toBe(false);
  });

  it('greets by first name', () => {
    expect(firstNameOf(create({ name: ' Ada Mae Field' }))).toBe('Ada');
  });`,
  },

  address: {
    exports: ['addressLines', 'isSameAddress'],
    code: `
/** The way it is written on a parcel. */
export function addressLines(address: Address): readonly string[] {
  const { recipient, extra, street, postalCode, city, country } = address;
  return [recipient, extra, street, \`\${postalCode} \${city}\`, country].filter(
    (line): line is string => Boolean(line?.trim()),
  );
}

/** Whether both lead to the same door, however they are called. */
export function isSameAddress(one: Address, other: Address): boolean {
  const key = ({ street, extra = '', postalCode, country }: Address) =>
    [street, extra, postalCode, country].join('|').toLowerCase().replace(/\\s+/g, '');
  return key(one) === key(other);
}`,
    tests: `
  it('is written like on a parcel', () => {
    expect(addressLines(create({ extra: ' ' }))).toEqual([
      'Ada Field',
      '12 Harbour Street',
      '10200 Eastmere',
      'AT',
    ]);
  });

  it('notices the same door under another name', () => {
    const again = create({ id: 'demo:2', label: 'Grandma', street: '12 harbour  street' });

    expect(isSameAddress(create(), again)).toBe(true);
    expect(isSameAddress(create(), create({ extra: 'Door 7' }))).toBe(false);
  });`,
  },

  price: {
    exports: ['discountOf', 'isPriceValid', 'taxIn'],
    imports: MONEY,
    code: `
/** In percent, or \`undefined\` when it never cost more. */
export function discountOf({ amount, before }: Pick<Price, 'amount' | 'before'>): number | undefined {
  if (!before || before.currency !== amount.currency || before.amount <= amount.amount) {
    return undefined;
  }
  return Math.round((1 - amount.amount / before.amount) * 100);
}

/** The tax that is part of it, or comes on top of it. */
export function taxIn({ amount, taxRate = 0, taxIncluded }: Price): Money {
  const share = taxIncluded ? taxRate / (100 + taxRate) : taxRate / 100;
  return { amount: Math.round(amount.amount * share * 100) / 100, currency: amount.currency };
}

export function isPriceValid({ validUntil }: Price, now = new Date()): boolean {
  return validUntil === undefined || Date.parse(validUntil) >= now.getTime();
}`,
    tests: `
  it('only calls it a discount when it cost more before', () => {
    const amount = { amount: 75, currency: 'EUR' };

    expect(discountOf({ amount, before: { amount: 100, currency: 'EUR' } })).toBe(25);
    expect(discountOf({ amount, before: { amount: 60, currency: 'EUR' } })).toBeUndefined();
    expect(discountOf({ amount, before: { amount: 100, currency: 'CHF' } })).toBeUndefined();
  });

  it('knows the tax inside and on top', () => {
    const amount = { amount: 120, currency: 'EUR' };

    expect(taxIn(create({ amount, taxRate: 20, taxIncluded: true })).amount).toBe(20);
    expect(taxIn(create({ amount, taxRate: 20, taxIncluded: false })).amount).toBe(24);
  });

  it('ends when it says so', () => {
    const price = create({ validUntil: '2026-03-09T12:00:00Z' });

    expect(isPriceValid(price, new Date('2026-03-09T11:00:00Z'))).toBe(true);
    expect(isPriceValid(price, new Date('2026-03-10T11:00:00Z'))).toBe(false);
  });`,
  },

  metric: {
    exports: ['metricChange', 'metricMood'],
    code: `
/** In percent since before, or \`undefined\` when there is nothing to compare with. */
export function metricChange({ value, before }: Metric): number | undefined {
  return before ? Math.round(((value - before) / before) * 1000) / 10 : undefined;
}

/** Whether the change is good news. Fewer returns are. */
export function metricMood(metric: Metric): 'good' | 'bad' | 'neutral' {
  const change = metricChange(metric) ?? 0;
  if (change === 0) return 'neutral';
  return change > 0 === (metric.goodWhen === 'up') ? 'good' : 'bad';
}`,
    tests: `
  it('compares with before', () => {
    expect(metricChange(create({ value: 110, before: 100 }))).toBe(10);
    expect(metricChange(create({ value: 110, before: 0 }))).toBeUndefined();
  });

  it('is glad about less when less is better', () => {
    const fewer = { value: 80, before: 100 };

    expect(metricMood(create({ ...fewer, goodWhen: 'down' }))).toBe('good');
    expect(metricMood(create({ ...fewer, goodWhen: 'up' }))).toBe('bad');
    expect(metricMood(create({ before: undefined }))).toBe('neutral');
  });`,
  },

  'media-asset': {
    exports: ['clippedAddress', 'fileSizeOf', 'isMediaAssetUsable'],
    code: `
const UNITS = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const;

/** In the unit people would use, for the \`number\` pipe. */
export function fileSizeOf({ bytes }: Pick<MediaAsset, 'bytes'>): {
  readonly value: number;
  readonly unit: (typeof UNITS)[number];
} {
  const step = Math.min(UNITS.length - 1, Math.floor(Math.log10(Math.max(1, bytes)) / 3));
  return { value: Math.round((bytes / 1000 ** step) * 10) / 10, unit: UNITS[step] };
}

/** Where the part of a video or a sound is that people should get. Browsers know this ending. */
export function clippedAddress({
  address,
  clipStart = 0,
  clipEnd,
}: Pick<MediaAsset, 'address' | 'clipStart' | 'clipEnd'>): string {
  if (!clipStart && clipEnd === undefined) return address;
  const [file] = address.split('#');
  return \`\${file}#t=\${clipStart}\${clipEnd === undefined ? '' : \`,\${clipEnd}\`}\`;
}

/** An image without a description can't be shown to everybody. */
export function isMediaAssetUsable({ status, kind, alt }: MediaAsset): boolean {
  return status === 'ready' && (kind !== 'image' || Boolean(alt?.trim()));
}`,
    tests: `
  it('picks a unit people would use', () => {
    expect(fileSizeOf({ bytes: 420 })).toEqual({ value: 420, unit: 'byte' });
    expect(fileSizeOf({ bytes: 2_450_000 })).toEqual({ value: 2.5, unit: 'megabyte' });
  });

  it('starts and stops a video where somebody cut it', () => {
    const address = '/tour.mp4';

    expect(clippedAddress({ address })).toBe('/tour.mp4');
    expect(clippedAddress({ address, clipStart: 2.5 })).toBe('/tour.mp4#t=2.5');
    expect(clippedAddress({ address, clipStart: 0, clipEnd: 8 })).toBe('/tour.mp4#t=0,8');
  });

  it('wants a description for an image', () => {
    expect(isMediaAssetUsable(create({ status: 'ready', kind: 'image' }))).toBe(false);
    expect(isMediaAssetUsable(create({ status: 'ready', kind: 'image', alt: 'A door' }))).toBe(true);
    expect(isMediaAssetUsable(create({ status: 'ready', kind: 'audio' }))).toBe(true);
  });`,
  },

  client: {
    exports: ['daysUntilRenewal', 'needsLargerPackage'],
    code: `
/** Negative when it is over. */
export function daysUntilRenewal({ renewsAt }: Client, now = new Date()): number {
  return Math.ceil((Date.parse(renewsAt) - now.getTime()) / 86_400_000);
}

/** Close to its limits, and there is something larger. */
export function needsLargerPackage({ usage, package: current }: Client): boolean {
  return usage >= 90 && current !== 'enterprise';
}`,
    tests: `
  it('counts the days until it renews', () => {
    const client = create({ renewsAt: '2026-03-12T12:00:00Z' });

    expect(daysUntilRenewal(client, new Date('2026-03-09T12:00:00Z'))).toBe(3);
  });

  it('suggests a larger package while there is one', () => {
    expect(needsLargerPackage(create({ usage: 95, package: 'growth' }))).toBe(true);
    expect(needsLargerPackage(create({ usage: 95, package: 'enterprise' }))).toBe(false);
  });`,
  },

  market: {
    exports: ['canBeVisited', 'hasModule'],
    code: `
/** During maintenance people still see a page, but can't do anything. */
export function canBeVisited({ status }: Market): boolean {
  return status === 'live' || status === 'maintenance';
}

/** \`purchase\` stands for everything in it. */
export function hasModule({ modules }: Market, module: string): boolean {
  return modules.some((one) => one === module || one.startsWith(\`\${module}/\`));
}`,
    tests: `
  it('can only be visited after it opened', () => {
    expect(canBeVisited(create({ status: 'draft' }))).toBe(false);
    expect(canBeVisited(create({ status: 'maintenance' }))).toBe(true);
  });

  it('finds a module by its area too', () => {
    const market = create({ modules: ['purchase/bag'] });

    expect(hasModule(market, 'purchase')).toBe(true);
    expect(hasModule(market, 'purchase/offers')).toBe(false);
  });`,
  },

  category: {
    exports: ['categoryTrail', 'childCategories'],
    code: `
/** From the top down to this one, for breadcrumbs. */
export function categoryTrail(category: Category, all: readonly Category[]): readonly Category[] {
  const trail = [category];
  for (;;) {
    const parent = all.find(({ id }) => id === trail[0].parentId);
    // A category can't be above itself, whatever somebody entered.
    if (!parent || trail.includes(parent)) return trail;
    trail.unshift(parent);
  }
}

/** The ones directly below, or at the top without an id. */
export function childCategories(all: readonly Category[], parentId?: string): readonly Category[] {
  return all
    .filter((one) => one.parentId === parentId && one.status === 'visible')
    .sort((one, other) => one.position - other.position);
}`,
    tests: `
  it('finds its way up, even in a circle', () => {
    const top = create({ id: 'demo:1', parentId: 'demo:2' });
    const child = create({ id: 'demo:2', parentId: 'demo:1' });

    expect(categoryTrail(child, [top, child]).map(({ id }) => id)).toEqual(['demo:1', 'demo:2']);
  });

  it('shows the visible ones below, in order', () => {
    const all = [
      create({ id: 'demo:1', position: 2 }),
      create({ id: 'demo:2', position: 1 }),
      create({ id: 'demo:3', status: 'hidden' }),
      create({ id: 'demo:4', parentId: 'demo:1' }),
    ];

    expect(childCategories(all).map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
    expect(childCategories(all, 'demo:1').map(({ id }) => id)).toEqual(['demo:4']);
  });`,
  },

  seller: {
    exports: ['isSellerNew', 'isTopSeller'],
    code: `
/** Good for a long time, with enough people who say so. */
export function isTopSeller({ rating, reviews, answersWithin }: Seller): boolean {
  return rating >= 4.7 && reviews >= 50 && answersWithin <= 24;
}

/** A single bad review says little, so nobody is judged by it yet. */
export function isSellerNew({ reviews, sales }: Seller): boolean {
  return reviews < 5 && sales < 10;
}`,
    tests: `
  it('needs enough reviews to be at the top', () => {
    expect(isTopSeller(create({ rating: 4.9, reviews: 80 }))).toBe(true);
    expect(isTopSeller(create({ rating: 5, reviews: 2 }))).toBe(false);
  });

  it('is new until people bought there', () => {
    expect(isSellerNew(create({ reviews: 0, sales: 0 }))).toBe(true);
    expect(isSellerNew(create({ reviews: 0, sales: 40 }))).toBe(false);
  });`,
  },

  listing: {
    exports: [
      'isAuctionRunning',
      'isListingAvailable',
      'isListingNew',
      'listingPrice',
    ],
    imports: `import type { Price } from '@marketplace/entities/price/model';`,
    code: `
const NEW_FOR = 3 * 86_400_000;

/** Everything a price tag needs. */
export function listingPrice(listing: Listing): Price {
  const { id, price, previousPrice, per, saleMode, endsAt } = listing;
  const isAuction = saleMode === 'auction';
  return {
    id,
    amount: price,
    before: previousPrice,
    per,
    note: isAuction ? 'Highest bid' : 'Price',
    taxIncluded: true,
    negotiable: saleMode === 'offers',
    validUntil: isAuction ? endsAt : undefined,
  };
}

/** Whether somebody could get it right now. */
export function isListingAvailable({ status, quantity }: Pick<Listing, 'status' | 'quantity'>): boolean {
  return status === 'live' && quantity > 0;
}

export function isListingNew({ publishedAt }: Listing, now = new Date()): boolean {
  const age = now.getTime() - Date.parse(publishedAt);
  return age >= 0 && age < NEW_FOR;
}

export function isAuctionRunning({ saleMode, status, endsAt }: Listing, now = new Date()): boolean {
  return (
    saleMode === 'auction' &&
    status === 'live' &&
    endsAt !== undefined &&
    Date.parse(endsAt) > now.getTime()
  );
}`,
    tests: `
  it('is available while it is live and there is one left', () => {
    expect(isListingAvailable({ status: 'live', quantity: 1 })).toBe(true);
    expect(isListingAvailable({ status: 'live', quantity: 0 })).toBe(false);
    expect(isListingAvailable({ status: 'reserved', quantity: 1 })).toBe(false);
  });

  it('is new for three days', () => {
    const one = create({ publishedAt: '2026-03-09T12:00:00Z' });

    expect(isListingNew(one, new Date('2026-03-11T12:00:00Z'))).toBe(true);
    expect(isListingNew(one, new Date('2026-03-13T12:00:00Z'))).toBe(false);
  });

  it('has a price tag that says how it is sold', () => {
    const auction = create({ saleMode: 'auction', status: 'live', endsAt: '2026-03-10T12:00:00Z' });

    expect(listingPrice(auction)).toMatchObject({ note: 'Highest bid', validUntil: '2026-03-10T12:00:00Z' });
    expect(listingPrice(create({ saleMode: 'offers' }))).toMatchObject({ note: 'Price', negotiable: true });
    expect(isAuctionRunning(auction, new Date('2026-03-09T12:00:00Z'))).toBe(true);
    expect(isAuctionRunning(auction, new Date('2026-03-11T12:00:00Z'))).toBe(false);
  });`,
  },

  collection: {
    exports: ['isInCollection', 'toggleInCollection'],
    code: `
export function isInCollection({ listingIds }: Collection, listingId: string): boolean {
  return listingIds.includes(listingId);
}

/** The new list, to save. What was added last comes first. */
export function toggleInCollection(collection: Collection, listingId: string): readonly string[] {
  return isInCollection(collection, listingId)
    ? collection.listingIds.filter((id) => id !== listingId)
    : [listingId, ...collection.listingIds];
}`,
    tests: `
  it('takes a listing in and out', () => {
    const collection = create({ listingIds: ['demo:1'] });

    expect(toggleInCollection(collection, 'demo:2')).toEqual(['demo:2', 'demo:1']);
    expect(toggleInCollection(collection, 'demo:1')).toEqual([]);
    expect(isInCollection(collection, 'demo:1')).toBe(true);
  });`,
  },

  guide: {
    types: ['GuideSection'],
    exports: ['isGuideUpcoming', 'minutesToRead'],
    code: `
const WORDS_PER_MINUTE = 200;

/** For whoever writes one and doesn't want to guess. */
export function minutesToRead(sections: readonly GuideSection[]): number {
  const words = sections.flatMap(({ heading, text }) => \`\${heading} \${text}\`.split(/\\s+/).filter(Boolean));
  return Math.max(1, Math.round(words.length / WORDS_PER_MINUTE));
}

/** An event people can still go to. */
export function isGuideUpcoming({ kind, startsAt }: Guide, now = new Date()): boolean {
  return kind === 'event' && startsAt !== undefined && Date.parse(startsAt) > now.getTime();
}`,
    tests: `
  it('takes a minute for two hundred words', () => {
    const section = { heading: 'Start', text: 'word '.repeat(399) };

    expect(minutesToRead([section])).toBe(2);
    expect(minutesToRead([])).toBe(1);
  });

  it('is upcoming until it starts', () => {
    const event = create({ kind: 'event', startsAt: '2026-03-09T12:00:00Z' });

    expect(isGuideUpcoming(event, new Date('2026-03-08T12:00:00Z'))).toBe(true);
    expect(isGuideUpcoming(event, new Date('2026-03-10T12:00:00Z'))).toBe(false);
  });`,
  },

  review: {
    exports: ['averageRating', 'ratingCounts'],
    code: `
/** With one decimal, or \`undefined\` without reviews. */
export function averageRating(reviews: readonly Pick<Review, 'rating'>[]): number | undefined {
  if (!reviews.length) return undefined;
  const sum = reviews.reduce((all, { rating }) => all + rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

/** How often each number of stars was given, five stars first. */
export function ratingCounts(
  reviews: readonly Pick<Review, 'rating'>[],
): readonly { readonly stars: number; readonly count: number }[] {
  return [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter(({ rating }) => Math.round(rating) === stars).length,
  }));
}`,
    tests: `
  it('sums up ratings', () => {
    const reviews = [5, 5, 4].map((rating) => ({ rating }));

    expect(averageRating(reviews)).toBe(4.7);
    expect(averageRating([])).toBeUndefined();
    expect(ratingCounts(reviews).slice(0, 2)).toEqual([
      { stars: 5, count: 2 },
      { stars: 4, count: 1 },
    ]);
  });`,
  },

  comment: {
    exports: ['COMMENT_LENGTH', 'commentProblem'],
    code: `
/** A longer one is an article of its own. */
export const COMMENT_LENGTH = 2000;

/** Why it can't be kept like this, in words for whoever wrote it. */
export function commentProblem({ text }: Pick<Comment, 'text'>): string | undefined {
  if (!text.trim()) return 'It says nothing yet';
  return text.length > COMMENT_LENGTH ? 'It is too long for a comment' : undefined;
}`,
    tests: `
  it('says something, and not a whole book', () => {
    expect(commentProblem({ text: 'Thank you!' })).toBeUndefined();
    expect(commentProblem({ text: '  ' })).toBe('It says nothing yet');
    expect(commentProblem({ text: 'a'.repeat(COMMENT_LENGTH + 1) })).toBe('It is too long for a comment');
  });`,
  },

  question: {
    exports: ['mostUsefulQuestions'],
    code: `
/** Answered ones first, then what helped most people. */
export function mostUsefulQuestions(questions: readonly Question[], limit = 3): readonly Question[] {
  return questions
    .filter(({ status }) => status !== 'hidden')
    .sort(
      (one, other) =>
        Number(Boolean(other.answer)) - Number(Boolean(one.answer)) || other.helpful - one.helpful,
    )
    .slice(0, limit);
}`,
    tests: `
  it('puts what helps first', () => {
    const questions = [
      create({ id: 'demo:1', helpful: 9 }),
      create({ id: 'demo:2', helpful: 1, answer: 'Yes' }),
      create({ id: 'demo:3', helpful: 5, answer: 'No' }),
      create({ id: 'demo:4', helpful: 99, status: 'hidden' }),
    ];

    expect(mostUsefulQuestions(questions).map(({ id }) => id)).toEqual(['demo:3', 'demo:2', 'demo:1']);
  });`,
  },

  booking: {
    exports: ['bookingNights', 'bookingsClash'],
    code: `
export function bookingNights({ startsAt, endsAt }: Pick<Booking, 'startsAt' | 'endsAt'>): number {
  const day = (moment: string) => Date.parse(moment.slice(0, 10));
  return Math.max(0, Math.round((day(endsAt) - day(startsAt)) / 86_400_000));
}

/** Whether two people would stand at the same door. One may leave when the next arrives. */
export function bookingsClash(one: Booking, other: Booking): boolean {
  return (
    one.id !== other.id &&
    one.listingId === other.listingId &&
    isBookingOpen(one) &&
    isBookingOpen(other) &&
    one.startsAt < other.endsAt &&
    other.startsAt < one.endsAt
  );
}`,
    tests: `
  const march = (from: number, to: number) => ({
    startsAt: \`2026-03-\${from}T15:00:00Z\`,
    endsAt: \`2026-03-\${to}T10:00:00Z\`,
  });

  it('counts nights, not hours', () => {
    expect(bookingNights(march(10, 13))).toBe(3);
  });

  it('notices two at the same time', () => {
    const first = create({ id: 'demo:1', ...march(10, 13) });

    expect(bookingsClash(first, create({ id: 'demo:2', ...march(12, 14) }))).toBe(true);
    expect(bookingsClash(first, create({ id: 'demo:2', ...march(13, 14) }))).toBe(false);
    expect(bookingsClash(first, create({ id: 'demo:2', ...march(12, 14), status: 'cancelled' }))).toBe(false);
  });`,
  },

  offer: {
    imports: MONEY,
    exports: ['amountOnTheTable', 'belowAskingPrice', 'isOfferTooLate'],
    code: `
/** What accepting it now would cost: the counter-offer, if there is one. */
export function amountOnTheTable({ status, amount, counterAmount }: Offer): Money {
  return status === 'countered' && counterAmount ? counterAmount : amount;
}

/** In percent. Zero when it is as much as asked, or more. */
export function belowAskingPrice({ amount, askingPrice }: Pick<Offer, 'amount' | 'askingPrice'>): number {
  if (askingPrice.amount <= 0) return 0;
  return Math.max(0, Math.round((1 - amount.amount / askingPrice.amount) * 100));
}

export function isOfferTooLate(offer: Offer, now = new Date()): boolean {
  return isOfferOpen(offer) && Date.parse(offer.expiresAt) < now.getTime();
}`,
    tests: `
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('counts the counter-offer once there is one', () => {
    const prices = { amount: euros(80), counterAmount: euros(90) };

    expect(amountOnTheTable(create({ ...prices, status: 'open' }))).toEqual(euros(80));
    expect(amountOnTheTable(create({ ...prices, status: 'countered' }))).toEqual(euros(90));
  });

  it('says how far below the asking price it is', () => {
    expect(belowAskingPrice({ amount: euros(80), askingPrice: euros(100) })).toBe(20);
    expect(belowAskingPrice({ amount: euros(120), askingPrice: euros(100) })).toBe(0);
  });

  it('can only be late while it is open', () => {
    const later = new Date('2026-04-01T00:00:00Z');

    expect(isOfferTooLate(create({ status: 'open' }), later)).toBe(true);
    expect(isOfferTooLate(create({ status: 'paid' }), later)).toBe(false);
  });`,
  },

  bid: {
    imports: MONEY,
    exports: ['highestBid', 'lowestNextBid'],
    code: `
/** The first of two equal ones wins. */
export function highestBid(bids: readonly Bid[]): Bid | undefined {
  return bids
    .filter(({ status }) => status !== 'withdrawn')
    .reduce<Bid | undefined>((best, bid) => {
      if (!best) return bid;
      const more = bid.amount.amount - best.amount.amount;
      return more > 0 || (more === 0 && bid.placedAt < best.placedAt) ? bid : best;
    }, undefined);
}

/** At least five percent more, in steps that are easy to say. */
export function lowestNextBid(current: Money): Money {
  const step = current.amount < 100 ? 1 : current.amount < 1000 ? 10 : 100;
  const amount = Math.ceil((current.amount * 1.05) / step) * step;
  return { amount: Math.max(amount, current.amount + step), currency: current.currency };
}`,
    tests: `
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('finds the highest that still counts', () => {
    const bids = [
      create({ id: 'demo:1', amount: euros(40), placedAt: '2026-03-09T12:00:00Z' }),
      create({ id: 'demo:2', amount: euros(40), placedAt: '2026-03-09T11:00:00Z' }),
      create({ id: 'demo:3', amount: euros(90), status: 'withdrawn' }),
    ];

    expect(highestBid(bids)?.id).toBe('demo:2');
    expect(highestBid([])).toBeUndefined();
  });

  it('asks for a round step more', () => {
    expect(lowestNextBid(euros(10))).toEqual(euros(11));
    expect(lowestNextBid(euros(240))).toEqual(euros(260));
    expect(lowestNextBid(euros(8000))).toEqual(euros(8400));
  });`,
  },

  order: {
    types: ['OrderLine'],
    imports: `import { Money, sumMoney } from '@marketplace/toolkit/money';`,
    exports: [
      'canCancelOrder',
      'canReturnOrder',
      'orderItemCount',
      'orderSubtotal',
    ],
    code: `
const RETURN_DAYS = 30;

export function orderItemCount({ lines }: Pick<Order, 'lines'>): number {
  return lines.reduce((count, { quantity }) => count + quantity, 0);
}

export function orderSubtotal(lines: readonly OrderLine[], currency: string): Money {
  return sumMoney(
    lines.map(({ price, quantity }) => ({ ...price, amount: price.amount * quantity })),
    currency,
  );
}

export function canCancelOrder(order: Order): boolean {
  return canOrderBecome(order, 'cancelled') && order.status !== 'cancelled';
}

/** Thirty days from when it was due, for what can be sent back. */
export function canReturnOrder(order: Order, now = new Date()): boolean {
  const since = Date.parse(order.expectedAt ?? order.placedAt);
  return (
    order.status === 'delivered' &&
    order.deliveryMode !== 'digital' &&
    now.getTime() - since <= RETURN_DAYS * 86_400_000
  );
}`,
    tests: `
  it('counts and adds up what is in it', () => {
    const line = { listingId: 'demo:1', listingName: 'Tent', quantity: 2, price: { amount: 19.99, currency: 'EUR' } };

    expect(orderItemCount({ lines: [line, line] })).toBe(4);
    expect(orderSubtotal([line, line], 'EUR')).toEqual({ amount: 79.96, currency: 'EUR' });
  });

  it('can be cancelled until it leaves', () => {
    expect(canCancelOrder(create({ status: 'paid' }))).toBe(true);
    expect(canCancelOrder(create({ status: 'shipped' }))).toBe(false);
  });

  it('can be returned for thirty days', () => {
    const order = create({ status: 'delivered', placedAt: '2026-03-01T12:00:00Z' });

    expect(canReturnOrder(order, new Date('2026-03-30T12:00:00Z'))).toBe(true);
    expect(canReturnOrder(order, new Date('2026-04-02T12:00:00Z'))).toBe(false);
    expect(canReturnOrder({ ...order, deliveryMode: 'digital' }, new Date('2026-03-10T12:00:00Z'))).toBe(false);
  });`,
  },

  shipment: {
    types: ['ShipmentEvent'],
    exports: ['lastShipmentEvent', 'shipmentProgress'],
    code: `
const PROGRESS: Readonly<Record<ShipmentStatus, number>> = {
  preparing: 10,
  sent: 50,
  delayed: 50,
  'out-for-delivery': 85,
  delivered: 100,
  returned: 100,
  lost: 100,
  cancelled: 0,
};

/** From 0 to 100, for a progress bar. */
export function shipmentProgress({ status }: Pick<Shipment, 'status'>): number {
  return PROGRESS[status];
}

/** Carriers don't always report in order. */
export function lastShipmentEvent({ events }: Pick<Shipment, 'events'>): ShipmentEvent | undefined {
  return [...events].sort((one, other) => other.at.localeCompare(one.at))[0];
}`,
    tests: `
  it('gets further along the way', () => {
    expect(shipmentProgress({ status: 'preparing' })).toBe(10);
    expect(shipmentProgress({ status: 'delivered' })).toBe(100);
  });

  it('finds the newest event, whatever order they came in', () => {
    const events = [
      { at: '2026-03-09T09:00:00Z', place: 'Eastmere', text: 'Sorted' },
      { at: '2026-03-09T17:00:00Z', place: 'Northfield', text: 'Handed over' },
      { at: '2026-03-08T17:00:00Z', place: 'Eastmere', text: 'Picked up' },
    ];

    expect(lastShipmentEvent({ events })?.text).toBe('Handed over');
    expect(lastShipmentEvent({ events: [] })).toBeUndefined();
  });`,
  },

  payment: {
    imports: MONEY,
    exports: ['isPaymentRisky', 'refundableAmount'],
    code: `
/** What can still go back. Nothing before it was paid. */
export function refundableAmount({ status, amount, refunded }: Payment): Money {
  const canRefund = status === 'paid' || status === 'partly-refunded' || status === 'disputed';
  const left = canRefund ? amount.amount - (refunded?.amount ?? 0) : 0;
  return { amount: Math.max(0, Math.round(left * 100) / 100), currency: amount.currency };
}

/** Somebody should look at it before anything is sent. */
export function isPaymentRisky({ risk }: Pick<Payment, 'risk'>): boolean {
  return risk >= 70;
}`,
    tests: `
  it('only gives back what is left', () => {
    const amount = { amount: 50, currency: 'EUR' };
    const refunded = { amount: 19.9, currency: 'EUR' };

    expect(refundableAmount(create({ status: 'partly-refunded', amount, refunded })).amount).toBe(30.1);
    expect(refundableAmount(create({ status: 'pending', amount })).amount).toBe(0);
  });

  it('points out the risky ones', () => {
    expect(isPaymentRisky({ risk: 80 })).toBe(true);
    expect(isPaymentRisky({ risk: 10 })).toBe(false);
  });`,
  },

  payout: {
    exports: ['feeShare', 'payoutAmount'],
    imports: MONEY,
    code: `
/** What is left after fees. */
export function payoutAmount({ gross, fees }: Pick<Payout, 'gross' | 'fees'>): Money {
  return { amount: Math.round((gross.amount - fees.amount) * 100) / 100, currency: gross.currency };
}

/** In percent of the sales. */
export function feeShare({ gross, fees }: Pick<Payout, 'gross' | 'fees'>): number {
  return gross.amount > 0 ? Math.round((fees.amount / gross.amount) * 1000) / 10 : 0;
}`,
    tests: `
  it('takes the fees off', () => {
    const sales = {
      gross: { amount: 200, currency: 'EUR' },
      fees: { amount: 13.1, currency: 'EUR' },
    };

    expect(payoutAmount(sales)).toEqual({ amount: 186.9, currency: 'EUR' });
    expect(feeShare(sales)).toBe(6.6);
  });`,
  },

  invoice: {
    types: ['InvoiceLine'],
    imports: `import { Money, percentageOf, sumMoney } from '@marketplace/toolkit/money';`,
    exports: ['invoiceTotals', 'isInvoiceOverdue'],
    code: `
export function invoiceTotals(
  lines: readonly InvoiceLine[],
  taxRate: number,
  currency: string,
): { readonly net: Money; readonly tax: Money; readonly total: Money } {
  const net = sumMoney(
    lines.map(({ price, quantity }) => ({ ...price, amount: price.amount * quantity })),
    currency,
  );
  const tax = percentageOf(net, taxRate);
  return { net, tax, total: sumMoney([net, tax], currency) };
}

/** Also when nobody has changed its status yet. */
export function isInvoiceOverdue({ status, dueAt }: Invoice, now = new Date()): boolean {
  return status === 'overdue' || (status === 'open' && Date.parse(dueAt) < now.getTime());
}`,
    tests: `
  it('adds tax on top', () => {
    const lines = [{ text: 'Plan', quantity: 3, price: { amount: 10.5, currency: 'EUR' } }];

    expect(invoiceTotals(lines, 20, 'EUR')).toMatchObject({
      net: { amount: 31.5 },
      tax: { amount: 6.3 },
      total: { amount: 37.8 },
    });
  });

  it('is overdue the day after, unless it was paid', () => {
    const later = new Date('2026-05-01T12:00:00Z');

    expect(isInvoiceOverdue(create({ status: 'open' }), later)).toBe(true);
    expect(isInvoiceOverdue(create({ status: 'paid' }), later)).toBe(false);
  });`,
  },

  claim: {
    exports: ['isClaimUrgent', 'whoseTurn'],
    code: `
/** Who has to do something next. */
export function whoseTurn({ status }: Pick<Claim, 'status'>): 'buyer' | 'seller' | 'us' | 'nobody' {
  switch (status) {
    case 'open':
    case 'waiting-for-seller':
      return 'seller';
    case 'waiting-for-buyer':
      return 'buyer';
    case 'escalated':
      return 'us';
    default:
      return 'nobody';
  }
}

/** Less than a day left, or already too late. */
export function isClaimUrgent(claim: Claim, now = new Date()): boolean {
  return isClaimOpen(claim) && Date.parse(claim.answerBy) - now.getTime() < 86_400_000;
}`,
    tests: `
  it('knows whose turn it is', () => {
    expect(whoseTurn({ status: 'open' })).toBe('seller');
    expect(whoseTurn({ status: 'escalated' })).toBe('us');
    expect(whoseTurn({ status: 'decided' })).toBe('nobody');
  });

  it('gets urgent on the last day', () => {
    const claim = create({ answerBy: '2026-03-09T12:00:00Z' });

    expect(isClaimUrgent(claim, new Date('2026-03-08T18:00:00Z'))).toBe(true);
    expect(isClaimUrgent(claim, new Date('2026-03-06T18:00:00Z'))).toBe(false);
  });`,
  },

  promotion: {
    imports: `import { Money, percentageOf } from '@marketplace/toolkit/money';`,
    exports: ['canUsePromotion', 'savingsWith'],
    code: `
export function canUsePromotion(promotion: Promotion, total: Money, now = new Date()): boolean {
  const { status, startsAt, endsAt, minimum, limit, used } = promotion;
  return (
    status === 'active' &&
    Date.parse(startsAt) <= now.getTime() &&
    now.getTime() <= Date.parse(endsAt) &&
    total.amount >= (minimum?.amount ?? 0) &&
    (limit === undefined || used < limit)
  );
}

/** What it takes off. Never more than there is to pay. */
export function savingsWith({ percentage, amount }: Promotion, total: Money): Money {
  const saved = percentage ? percentageOf(total, percentage).amount : (amount?.amount ?? 0);
  return { amount: Math.min(saved, total.amount), currency: total.currency };
}`,
    tests: `
  const euros = (amount: number) => ({ amount, currency: 'EUR' });
  const now = new Date('2026-03-09T12:00:00Z');
  const running = {
    status: 'active' as const,
    startsAt: '2026-03-01T00:00:00Z',
    endsAt: '2026-03-31T00:00:00Z',
  };

  it('has conditions', () => {
    const promotion = create({ ...running, minimum: euros(50), limit: 10, used: 9 });

    expect(canUsePromotion(promotion, euros(50), now)).toBe(true);
    expect(canUsePromotion(promotion, euros(49), now)).toBe(false);
    expect(canUsePromotion({ ...promotion, used: 10 }, euros(50), now)).toBe(false);
    expect(canUsePromotion(promotion, euros(50), new Date('2026-04-09T12:00:00Z'))).toBe(false);
  });

  it('never takes off more than there is', () => {
    expect(savingsWith(create({ percentage: 25 }), euros(80))).toEqual(euros(20));
    expect(savingsWith(create({ amount: euros(30) }), euros(12))).toEqual(euros(12));
  });`,
  },

  campaign: {
    exports: ['budgetUsed', 'clickRate'],
    code: `
/** In percent of the times it was shown. */
export function clickRate({ impressions, clicks }: Pick<Campaign, 'impressions' | 'clicks'>): number {
  return impressions > 0 ? Math.round((clicks / impressions) * 1000) / 10 : 0;
}

/** In percent, never more than all of it. */
export function budgetUsed({ budget, spent }: Pick<Campaign, 'budget' | 'spent'>): number {
  return budget.amount > 0 ? Math.min(100, Math.round((spent.amount / budget.amount) * 100)) : 0;
}`,
    tests: `
  it('measures what it brings and costs', () => {
    const euros = (amount: number) => ({ amount, currency: 'EUR' });

    expect(clickRate({ impressions: 2000, clicks: 45 })).toBe(2.3);
    expect(clickRate({ impressions: 0, clicks: 0 })).toBe(0);
    expect(budgetUsed({ budget: euros(200), spent: euros(50) })).toBe(25);
    expect(budgetUsed({ budget: euros(200), spent: euros(260) })).toBe(100);
  });`,
  },

  conversation: {
    types: ['ConversationMessage'],
    exports: ['lastMessageOf', 'otherPersonIn'],
    code: `
export function lastMessageOf({ messages }: Pick<Conversation, 'messages'>): ConversationMessage | undefined {
  return messages.at(-1);
}

/** Who somebody is talking to. */
export function otherPersonIn(
  { startedById, startedByName, withId, withName }: Conversation,
  ownId: string | undefined,
): { readonly id: string; readonly name: string } {
  return ownId === withId ? { id: startedById, name: startedByName } : { id: withId, name: withName };
}`,
    tests: `
  it('shows the one on the other side', () => {
    const conversation = create({
      startedById: 'demo:1',
      startedByName: 'Ada',
      withId: 'demo:2',
      withName: 'Milo',
    });

    expect(otherPersonIn(conversation, 'demo:1').name).toBe('Milo');
    expect(otherPersonIn(conversation, 'demo:2').name).toBe('Ada');
  });

  it('knows what was said last', () => {
    expect(lastMessageOf(create())?.text).toBe('Hello! Is it still available?');
    expect(lastMessageOf({ messages: [] })).toBeUndefined();
  });`,
  },

  notification: {
    exports: ['notificationsByDay', 'unreadCount'],
    code: `
export function unreadCount(notifications: readonly Pick<Notification, 'status'>[]): number {
  return notifications.filter(({ status }) => status === 'unread').length;
}

/** For an inbox with a heading per day, today first. */
export function notificationsByDay(
  notifications: readonly Notification[],
): readonly { readonly day: string; readonly notifications: readonly Notification[] }[] {
  const days = new Map<string, Notification[]>();
  for (const one of [...notifications].sort((a, b) => b.sentAt.localeCompare(a.sentAt))) {
    const day = one.sentAt.slice(0, 10);
    days.set(day, [...(days.get(day) ?? []), one]);
  }
  return [...days].map(([day, ofDay]) => ({ day, notifications: ofDay }));
}`,
    tests: `
  it('counts what is new', () => {
    expect(unreadCount([{ status: 'unread' }, { status: 'read' }])).toBe(1);
  });

  it('puts them under their day, the last one first', () => {
    const notifications = [
      create({ id: 'demo:1', sentAt: '2026-03-08T12:00:00Z' }),
      create({ id: 'demo:2', sentAt: '2026-03-09T09:00:00Z' }),
      create({ id: 'demo:3', sentAt: '2026-03-09T12:00:00Z' }),
    ];

    expect(
      notificationsByDay(notifications).map(({ day, notifications: all }) => [day, all.map(({ id }) => id)]),
    ).toEqual([
      ['2026-03-09', ['demo:3', 'demo:2']],
      ['2026-03-08', ['demo:1']],
    ]);
  });`,
  },

  'abuse-report': {
    exports: ['mostUrgentReports'],
    code: `
const URGENCY: Readonly<Record<AbuseReport['priority'], number>> = { high: 0, normal: 1, low: 2 };

/** The queue: what is still open, urgent first, and the oldest of those first. */
export function mostUrgentReports(reports: readonly AbuseReport[]): readonly AbuseReport[] {
  return reports
    .filter(isAbuseReportOpen)
    .sort(
      (one, other) =>
        URGENCY[one.priority] - URGENCY[other.priority] || one.reportedAt.localeCompare(other.reportedAt),
    );
}`,
    tests: `
  it('makes a queue of what is open', () => {
    const reports = [
      create({ id: 'demo:1', priority: 'low' }),
      create({ id: 'demo:2', priority: 'high', reportedAt: '2026-03-09T12:00:00Z' }),
      create({ id: 'demo:3', priority: 'high', reportedAt: '2026-03-08T12:00:00Z' }),
      create({ id: 'demo:4', priority: 'high', status: 'dismissed' }),
    ];

    expect(mostUrgentReports(reports).map(({ id }) => id)).toEqual(['demo:3', 'demo:2', 'demo:1']);
  });`,
  },

  case: {
    exports: ['isCaseLate', 'nextCases'],
    code: `
/** Somebody waits longer than we promised. */
export function isCaseLate(one: Case, now = new Date()): boolean {
  return (
    (one.status === 'new' || one.status === 'open') &&
    one.answerBy !== undefined &&
    Date.parse(one.answerBy) < now.getTime()
  );
}

/** What to answer next: urgent ones, then whoever waits longest. */
export function nextCases(cases: readonly Case[]): readonly Case[] {
  return cases
    .filter(({ status }) => status === 'new' || status === 'open')
    .sort(
      (one, other) =>
        Number(other.priority === 'urgent') - Number(one.priority === 'urgent') ||
        one.openedAt.localeCompare(other.openedAt),
    );
}`,
    tests: `
  it('is late when we are the ones to answer', () => {
    const late = { answerBy: '2026-03-08T12:00:00Z' };
    const now = new Date('2026-03-09T12:00:00Z');

    expect(isCaseLate(create({ ...late, status: 'open' }), now)).toBe(true);
    expect(isCaseLate(create({ ...late, status: 'waiting' }), now)).toBe(false);
  });

  it('puts the urgent ones first in the queue', () => {
    const cases = [
      create({ id: 'demo:1', openedAt: '2026-03-01T12:00:00Z' }),
      create({ id: 'demo:2', priority: 'urgent' }),
      create({ id: 'demo:3', status: 'closed' }),
    ];

    expect(nextCases(cases).map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });`,
  },

  'source-connection': {
    exports: ['connectionHealth'],
    code: `
/** What a traffic light would show. */
export function connectionHealth({
  status,
  successRate,
  milliseconds,
}: Pick<SourceConnection, 'status' | 'successRate' | 'milliseconds'>): 'good' | 'slow' | 'bad' | 'off' {
  if (status === 'off' || status === 'setup') return 'off';
  if (status === 'failing' || successRate < 90) return 'bad';
  return milliseconds > 1000 || successRate < 98 ? 'slow' : 'good';
}`,
    tests: `
  it('judges how well it answers', () => {
    const fine = { status: 'connected' as const, successRate: 99.5, milliseconds: 80 };

    expect(connectionHealth(fine)).toBe('good');
    expect(connectionHealth({ ...fine, milliseconds: 1500 })).toBe('slow');
    expect(connectionHealth({ ...fine, successRate: 71 })).toBe('bad');
    expect(connectionHealth({ ...fine, status: 'off' })).toBe('off');
  });`,
  },

  quote: {
    exports: ['bestQuote', 'extraCost'],
    code: `
/** What paying monthly costs on top, or \`undefined\` when it is paid at once. */
export function extraCost({ total, monthly, months }: Quote): number | undefined {
  if (!monthly || !months) return undefined;
  return Math.max(0, Math.round((monthly.amount * months - total.amount) * 100) / 100);
}

/** The cheapest somebody can still accept. */
export function bestQuote(quotes: readonly Quote[], now = new Date()): Quote | undefined {
  return quotes
    .filter(({ status, validUntil }) => status === 'offered' && Date.parse(validUntil) > now.getTime())
    .sort((one, other) => one.total.amount - other.total.amount)[0];
}`,
    tests: `
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('shows what paying monthly really costs', () => {
    expect(extraCost(create({ total: euros(1000), monthly: euros(90), months: 12 }))).toBe(80);
    expect(extraCost(create({ total: euros(1000) }))).toBeUndefined();
  });

  it('finds the cheapest that is still valid', () => {
    const valid = { status: 'offered' as const, validUntil: '2026-03-20T12:00:00Z' };
    const quotes = [
      create({ id: 'demo:1', ...valid, total: euros(300) }),
      create({ id: 'demo:2', ...valid, total: euros(200) }),
      create({ id: 'demo:3', ...valid, total: euros(100), validUntil: '2026-03-01T12:00:00Z' }),
    ];

    expect(bestQuote(quotes, new Date('2026-03-09T12:00:00Z'))?.id).toBe('demo:2');
  });`,
  },

  ...COMPANY_RULES,
  ...EVENTS_RULES,
  ...MARKETING_RULES,
  ...CONTENT_RULES,
  ...PLATFORM_RULES,
  ...FINANCE_AUCTION_RULES,
  ...FLEET_STAFF_RULES,
  ...PLANNED_RULES,
};
