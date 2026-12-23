/** What is special about each of them, like ../entities/rules.mjs. */
const MONEY = `import type { Money } from '@marketplace/toolkit/money';`;
const euros = `const euros = (amount: number) => ({ amount, currency: 'EUR' });`;

export const FINANCE_AUCTION_RULES = {
  'ledger-account': {
    exports: ['ledgerAccountProblem', 'isProfitAccount'],
    code: `
/** Whether it counts towards profit and loss, not towards what is owned and owed. */
export function isProfitAccount({ kind }: Pick<LedgerAccount, 'kind'>): boolean {
  return kind === 'income' || kind === 'expense';
}

export function ledgerAccountProblem({ code, status, balance }: LedgerAccount): string | undefined {
  if (!/^[0-9]{3,6}$/.test(code)) return 'A number has three to six digits';
  if (status === 'closed' && balance.amount !== 0) return 'Only an empty account can be closed';
  return undefined;
}`,
    tests: `
  it('counts income and costs towards the profit', () => {
    expect(isProfitAccount({ kind: 'income' })).toBe(true);
    expect(isProfitAccount({ kind: 'asset' })).toBe(false);
  });

  it('needs a number made of digits', () => {
    expect(ledgerAccountProblem(create({ code: '1200' }))).toBeUndefined();
    expect(ledgerAccountProblem(create({ code: 'bank' }))).toBe('A number has three to six digits');
  });`,
  },

  'ledger-entry': {
    imports: MONEY,
    exports: ['signedAmount', 'ledgerEntryProblem'],
    code: `
/** What goes in on the debit side counts up, the other side down. */
export function signedAmount({ amount, side }: Pick<LedgerEntry, 'amount' | 'side'>): Money {
  return side === 'debit' ? amount : { ...amount, amount: -amount.amount };
}

export function ledgerEntryProblem({ amount, status, receipt }: LedgerEntry): string | undefined {
  if (amount.amount <= 0) return 'The amount has to be more than nothing';
  if (status === 'posted' && !receipt) return 'Say which receipt it is';
  return undefined;
}`,
    tests: `
  ${euros}

  it('counts credit down', () => {
    expect(signedAmount({ amount: euros(5), side: 'credit' })).toEqual(euros(-5));
  });

  it('is only posted with a receipt', () => {
    expect(ledgerEntryProblem(create({ amount: euros(5), status: 'posted', receipt: undefined }))).toBe('Say which receipt it is');
  });`,
  },

  'bank-transaction': {
    exports: ['isMoneyIn', 'bankTransactionProblem'],
    code: `
export function isMoneyIn({ amount }: Pick<BankTransaction, 'amount'>): boolean {
  return amount.amount > 0;
}

export function bankTransactionProblem({ amount }: BankTransaction): string | undefined {
  return amount.amount === 0 ? 'Nothing moved' : undefined;
}`,
    tests: `
  ${euros}

  it('tells money in from money out', () => {
    expect(isMoneyIn({ amount: euros(5) })).toBe(true);
    expect(isMoneyIn({ amount: euros(-5) })).toBe(false);
    expect(bankTransactionProblem(create({ amount: euros(0) }))).toBe('Nothing moved');
  });`,
  },

  'auction-sale': {
    exports: ['isBiddingTime', 'auctionSaleProblem'],
    code: `
export function isBiddingTime({ status, startsAt, endsAt }: AuctionSale, now = new Date()): boolean {
  return status === 'open' && Date.parse(startsAt) <= now.getTime() && now.getTime() < Date.parse(endsAt);
}

export function auctionSaleProblem({ startsAt, endsAt, premium }: AuctionSale): string | undefined {
  if (Date.parse(endsAt) <= Date.parse(startsAt)) return 'It has to end after it starts';
  if (premium < 0 || premium > 40) return 'A premium is between 0 and 40 percent';
  return undefined;
}`,
    tests: `
  const times = { startsAt: '2026-03-01T10:00:00Z', endsAt: '2026-03-02T10:00:00Z' };

  it('takes bids only while it is open', () => {
    const now = new Date('2026-03-01T12:00:00Z');

    expect(isBiddingTime(create({ ...times, status: 'open' }), now)).toBe(true);
    expect(isBiddingTime(create({ ...times, status: 'closed' }), now)).toBe(false);
  });

  it('ends after it starts', () => {
    expect(auctionSaleProblem(create({ startsAt: times.endsAt, endsAt: times.startsAt }))).toBe('It has to end after it starts');
  });`,
  },

  consignment: {
    imports: MONEY,
    exports: ['payoutFor', 'consignmentProblem'],
    code: `
/** What whoever brought it gets, when it goes for this much. */
export function payoutFor({ commission }: Pick<Consignment, 'commission'>, hammer: Money): Money {
  return { ...hammer, amount: Math.round(hammer.amount * (100 - commission)) / 100 };
}

export function consignmentProblem({ estimate, reserve, pieces }: Consignment): string | undefined {
  if (pieces < 1) return 'At least one piece';
  if (reserve && reserve.amount > estimate.amount) return 'The lowest price is above the estimate';
  return undefined;
}`,
    tests: `
  ${euros}

  it('takes our share before paying out', () => {
    expect(payoutFor({ commission: 15 }, euros(200))).toEqual(euros(170));
  });

  it('keeps the lowest price within the estimate', () => {
    expect(consignmentProblem(create({ estimate: euros(100), reserve: euros(200), pieces: 1 }))).toBe('The lowest price is above the estimate');
  });`,
  },

  lot: {
    imports: MONEY,
    exports: ['nextLotBid', 'lotProblem'],
    code: `
/** The least somebody can bid now: a step of about a twentieth above the highest. */
export function nextLotBid({ highest, startingPrice }: Pick<Lot, 'highest' | 'startingPrice'>): Money {
  if (!highest) return startingPrice;
  return { ...highest, amount: highest.amount + Math.max(1, Math.round(highest.amount / 20)) };
}

export function lotProblem({ status, highest, reserve }: Lot): string | undefined {
  if (status !== 'sold') return undefined;
  if (!highest) return 'Nobody bid on it';
  if (reserve && highest.amount < reserve.amount) return 'The bid is below the lowest price';
  return undefined;
}`,
    tests: `
  ${euros}

  it('asks for a step more than the highest bid', () => {
    expect(nextLotBid({ startingPrice: euros(50) })).toEqual(euros(50));
    expect(nextLotBid({ startingPrice: euros(50), highest: euros(200) })).toEqual(euros(210));
  });

  it('is only sold with a bid', () => {
    expect(lotProblem(create({ status: 'sold', highest: undefined }))).toBe('Nobody bid on it');
  });`,
  },

  bidder: {
    imports: MONEY,
    exports: ['mayBid', 'bidderProblem'],
    code: `
/** Whether they may bid this much. */
export function mayBid({ status, limit }: Pick<Bidder, 'status' | 'limit'>, amount: Money): boolean {
  return status === 'approved' && (!limit || amount.amount <= limit.amount);
}

export function bidderProblem({ limit }: Bidder): string | undefined {
  return limit && limit.amount <= 0 ? 'A limit has to be more than nothing' : undefined;
}`,
    tests: `
  ${euros}

  it('lets those bid who were let in, up to their limit', () => {
    expect(mayBid({ status: 'approved', limit: euros(100) }, euros(90))).toBe(true);
    expect(mayBid({ status: 'approved', limit: euros(100) }, euros(110))).toBe(false);
    expect(mayBid({ status: 'registered' }, euros(1))).toBe(false);
    expect(bidderProblem(create({ limit: euros(0) }))).toBe('A limit has to be more than nothing');
  });`,
  },

  'marketing-campaign': {
    exports: ['openRate', 'marketingCampaignProblem'],
    code: `
/** From 0 to 100. */
export function openRate({ sent, opened }: Pick<MarketingCampaign, 'sent' | 'opened'>): number {
  return sent ? Math.round((opened / sent) * 100) : 0;
}

export function marketingCampaignProblem({ startsAt, endsAt, budget }: MarketingCampaign): string | undefined {
  if (budget.amount < 0) return 'A budget can’t be less than nothing';
  if (endsAt && Date.parse(endsAt) <= Date.parse(startsAt)) return 'It has to end after it starts';
  return undefined;
}`,
    tests: `
  it('knows how many opened it', () => {
    expect(openRate({ sent: 200, opened: 50 })).toBe(25);
    expect(openRate({ sent: 0, opened: 0 })).toBe(0);
  });

  it('ends after it starts', () => {
    const times = { startsAt: '2026-03-02T10:00:00Z', endsAt: '2026-03-01T10:00:00Z' };

    expect(marketingCampaignProblem(create({ ...times, budget: { amount: 1, currency: 'EUR' } }))).toBe('It has to end after it starts');
  });`,
  },

  partner: {
    imports: MONEY,
    exports: ['owedTo', 'partnerProblem'],
    code: `
/** Earned, and not paid yet. Not everybody who looks is told. */
export function owedTo({ earned, paid }: Pick<Partner, 'earned' | 'paid'>): Money | undefined {
  if (!earned || !paid) return undefined;
  return { ...earned, amount: Math.max(0, Math.round((earned.amount - paid.amount) * 100) / 100) };
}

export function partnerProblem({ commission }: Partner): string | undefined {
  return commission !== undefined && (commission < 0 || commission > 50) ? 'A share is between 0 and 50 percent' : undefined;
}`,
    tests: `
  ${euros}

  it('owes them what was not paid yet', () => {
    expect(owedTo({ earned: euros(120), paid: euros(100) })).toEqual(euros(20));
    expect(partnerProblem(create({ commission: 60 }))).toBe('A share is between 0 and 50 percent');
  });`,
  },
};
