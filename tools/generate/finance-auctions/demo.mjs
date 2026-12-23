/** What is special about each of them in the demo, like ../sources/demo-entities.mjs. */

export const FINANCE_AUCTION_DEMO_ENTITIES = {
  'ledger-account': {
    make: `return LEDGER_ACCOUNTS.map(([code, name, kind], index) => ({
      id: \`demo:\${index + 1}\`,
      status: index === LEDGER_ACCOUNTS.length - 1 ? ('locked' as const) : ('open' as const),
      code,
      name,
      kind,
      balance: demo.money(chance.between(200, 60_000)),
      entries: chance.between(3, 200),
      note: chance.happens(0.4) ? \`Everything about \${name.toLowerCase()}.\` : undefined,
    }));`,
    from: ['LEDGER_ACCOUNTS'],
    problem: 'ledgerAccountProblem(after)',
    uses: ['ledgerAccountProblem'],
    few: true,
    draft: { name: 'Postage', code: '6800', kind: 'expense' },
  },
  'ledger-entry': {
    make: `return count(120, (number) => {
      const [text, account, side] = chance.pick(ENTRIES);
      return {
        id: \`demo:\${number}\`,
        status: chance.weighted({ posted: 8, draft: 2, cancelled: 1 }),
        text,
        accountId: \`demo:\${account}\`,
        side,
        amount: demo.money(chance.between(10, 4_000)),
        taxRate: chance.happens(0.6) ? 20 : undefined,
        receipt: \`R-\${2_000 + number}\`,
        bookedOn: demo.at(-chance.mostlyLow(0, 90)),
      };
    });`,
    before: `const ENTRIES = [
      ['Sales of the week', 5, 'credit'],
      ['Office rent', 8, 'debit'],
      ['Parcel service', 9, 'debit'],
      ['Money from the card provider', 1, 'debit'],
      ['Wages', 7, 'debit'],
      ['Fees from sellers', 6, 'credit'],
    ] as const;`,
    problem: 'ledgerEntryProblem(after)',
    uses: ['ledgerEntryProblem'],
    draft: {
      text: 'Stamps',
      accountId: 'demo:1',
      side: 'debit',
      amount: { amount: 12, currency: 'EUR' },
      bookedOn: '2026-03-01T10:00:00Z',
    },
  },
  'bank-transaction': {
    make: `return count(120, (number) => {
      const out = chance.happens(0.45);
      const counterparty = chance.pick(out ? PAID : PAYING);
      return {
        id: \`demo:\${number}\`,
        status: chance.weighted({ matched: 7, new: 3, ignored: 1 }),
        counterparty,
        purpose: out ? \`Bill \${3_000 + number}\` : \`Invoice \${2_000 + number}\`,
        amount: demo.money((out ? -1 : 1) * chance.between(20, 5_000)),
        method: chance.pick(['transfer', 'direct-debit', 'card'] as const),
        reference: chance.happens(0.7) ? \`REF-\${7_000 + number}\` : undefined,
        account: out ? 'Payouts' : 'Main account',
        bookedAt: demo.at(-chance.mostlyLow(0, 60)),
      };
    });`,
    before: `const PAYING = ['Harbour Supply', 'Card provider', 'Lantern Studio', 'Mill Lane Traders'];
    const PAID = ['City Works', 'Parcel service', 'Office landlord', 'Cloud hosting'];`,
    problem: 'bankTransactionProblem(after)',
    uses: ['bankTransactionProblem'],
    draft: {
      counterparty: 'City Works',
      purpose: 'Water',
      amount: { amount: -40, currency: 'EUR' },
      method: 'transfer',
      account: 'Main account',
      bookedAt: '2026-03-01T10:00:00Z',
    },
  },
  'auction-sale': {
    make: `return AUCTION_SALES.map((name, index) => {
      const status = (['open', 'open', 'planned', 'planned', 'planned', 'closed', 'settled', 'settled', 'cancelled'] as const)[index % 9];
      const starts = status === 'planned' ? 5 + index * 3 : status === 'open' ? -2 : -20 - index * 5;
      return {
        id: \`demo:\${index + 1}\`,
        status,
        name,
        about: 'Pieces from several houses, all looked at by us before they were taken in.',
        cover: draw({ motif: 'box', hue: (index * 53) % 360, alt: name }),
        kind: chance.pick(['online', 'room', 'both'] as const),
        city: chance.pick(['Eastmere', 'Northfield', 'Port Alder', 'Lindenau']),
        startsAt: demo.at(starts),
        endsAt: demo.at(starts + 7),
        premium: chance.between(10, 22),
        lots: chance.between(12, 90),
        total: demo.money(status === 'closed' || status === 'settled' ? chance.between(2_000, 60_000) : 0),
      };
    });`,
    from: ['AUCTION_SALES', 'draw'],
    problem: 'auctionSaleProblem(after)',
    uses: ['auctionSaleProblem'],
    few: true,
    draft: {
      name: 'Things from the pier',
      about: 'Ropes and lamps.',
      kind: 'online',
      startsAt: '2026-04-01T10:00:00Z',
      endsAt: '2026-04-08T10:00:00Z',
      premium: 15,
    },
  },
  consignment: {
    make: `return count(80, (number) => {
      const [title, description] = chance.pick(THINGS);
      const estimate = chance.between(60, 3_000);
      return {
        id: \`demo:\${number}\`,
        status: chance.weighted({ offered: 3, accepted: 2, listed: 3, sold: 3, declined: 1, returned: 1 }),
        title,
        description,
        consignorId: demo.world.somebody(chance).id,
        estimate: demo.money(estimate),
        reserve: chance.happens(0.5) ? demo.money(Math.round(estimate * 0.7)) : undefined,
        commission: chance.between(10, 20),
        pieces: chance.between(1, 6),
        receivedAt: demo.at(-chance.between(1, 60)),
      };
    });`,
    before: `const THINGS = [
      ['Station clock', 'It runs. One glass has a small chip.'],
      ['Six oak chairs', 'Sturdy, with new seats.'],
      ['Map of the coast', 'Framed, a little yellow at the edges.'],
      ['Box of tin toys', 'Most of them still wind up.'],
      ['Writing desk', 'All drawers open. One key is missing.'],
    ] as const;`,
    problem: 'consignmentProblem(after)',
    uses: ['consignmentProblem'],
    draft: {
      title: 'Brass lamp',
      description: 'Works.',
      consignorId: 'demo:1',
      estimate: { amount: 90, currency: 'EUR' },
      commission: 15,
      pieces: 1,
    },
  },
  lot: {
    make: `return count(120, (number) => {
      const sale = (number - 1) % AUCTION_SALES.length;
      const [title, description] = chance.pick(THINGS);
      const estimate = chance.between(60, 3_000);
      const status = (['open', 'open', 'draft', 'draft', 'draft', 'sold', 'settled', 'unsold', 'withdrawn'] as const)[sale % 9];
      const hasBids = status === 'open' || status === 'sold' || status === 'settled';
      return {
        id: \`demo:\${number}\`,
        status,
        number: Math.floor((number - 1) / AUCTION_SALES.length) + 1,
        title,
        description,
        picture: draw({ motif: 'box', hue: (number * 37) % 360, alt: title }),
        saleId: \`demo:\${sale + 1}\`,
        listingId: undefined,
        estimate: demo.money(estimate),
        startingPrice: demo.money(Math.round(estimate * 0.5)),
        reserve: chance.happens(0.4) ? demo.money(Math.round(estimate * 0.7)) : undefined,
        highest: hasBids ? demo.money(Math.round(estimate * (0.75 + chance.next() * 0.5))) : undefined,
        bids: hasBids ? chance.between(1, 25) : 0,
        closesAt: demo.at(status === 'open' || status === 'draft' ? chance.between(1, 30) : -chance.between(1, 40)),
      };
    });`,
    before: `const THINGS = [
      ['Station clock', 'It runs. One glass has a small chip.'],
      ['Six oak chairs', 'Sturdy, with new seats.'],
      ['Map of the coast', 'Framed, a little yellow at the edges.'],
      ['Box of tin toys', 'Most of them still wind up.'],
      ['Writing desk', 'All drawers open. One key is missing.'],
    ] as const;`,
    from: ['AUCTION_SALES', 'draw'],
    problem: 'lotProblem(after)',
    uses: ['lotProblem'],
    draft: {
      number: 7,
      title: 'Brass lamp',
      description: 'Works.',
      saleId: 'demo:1',
      estimate: { amount: 90, currency: 'EUR' },
      startingPrice: { amount: 40, currency: 'EUR' },
      closesAt: '2026-04-01T10:00:00Z',
    },
  },
  bidder: {
    make: `return count(120, (number) => {
      const status = chance.weighted({ approved: 8, registered: 2, refused: 1, blocked: 1 });
      const bids = status === 'approved' ? Math.round(chance.mostlyLow(0, 30)) : 0;
      return {
        id: \`demo:\${number}\`,
        status,
        paddle: \`A-\${100 + number}\`,
        userId: demo.world.somebody(chance).id,
        saleId: \`demo:\${((number - 1) % AUCTION_SALES.length) + 1}\`,
        way: chance.pick(['online', 'room', 'phone', 'written'] as const),
        limit: chance.happens(0.5) ? demo.money(chance.between(3, 90) * 100) : undefined,
        depositPaid: chance.happens(0.6),
        bids,
        won: Math.min(bids, chance.between(0, 3)),
        registeredAt: demo.at(-chance.between(1, 40)),
      };
    });`,
    from: ['AUCTION_SALES'],
    begin: { registeredAt: 'demo.at(0)' },
    problem: 'bidderProblem(after)',
    uses: ['bidderProblem'],
    draft: {
      paddle: 'B-7',
      userId: 'demo:1',
      saleId: 'demo:1',
      way: 'online',
      depositPaid: false,
    },
  },
  'marketing-campaign': {
    make: `return count(70, (number) => {
      const [name, subject, message] = CAMPAIGNS[(number - 1) % CAMPAIGNS.length];
      const status = chance.weighted({ done: 5, running: 2, scheduled: 2, draft: 2, paused: 1 });
      const sent = status === 'draft' || status === 'scheduled' ? 0 : chance.between(400, 18_000);
      const opened = Math.round(sent * (0.2 + chance.next() * 0.35));
      const budget = chance.between(2, 40) * 100;
      const starts = status === 'draft' || status === 'scheduled' ? chance.between(2, 30) : -chance.between(8, 200);
      return {
        id: \`demo:\${number}\`,
        status,
        name: \`\${name} \${Math.ceil(number / CAMPAIGNS.length)}\`,
        channel: chance.pick(['email', 'push', 'social', 'onsite'] as const),
        subject,
        message,
        picture: chance.happens(0.5) ? draw({ motif: 'box', hue: (number * 61) % 360, alt: name }) : undefined,
        audience: chance.pick(['Everybody', 'Bought in the last month', 'Saved something', 'Away for a while']),
        budget: demo.money(budget),
        spent: demo.money(sent ? budget * chance.next() : 0),
        sent,
        opened,
        clicked: Math.round(opened * chance.next() * 0.3),
        startsAt: demo.at(starts),
        endsAt: chance.happens(0.6) ? demo.at(starts + 14) : undefined,
      };
    });`,
    before: `const CAMPAIGNS = [
      ['Spring clear-out', 'Room for something new', 'Take a look at what arrived this week.'],
      ['Welcome back', 'We saved your search', 'There are new things that match it.'],
      ['Sellers’ week', 'Less to pay on every sale', 'For one week, our fee is halved.'],
      ['Weekend finds', 'Picked by our team', 'Ten things we would buy ourselves.'],
    ] as const;`,
    from: ['draw'],
    problem: 'marketingCampaignProblem(after)',
    uses: ['marketingCampaignProblem'],
    draft: {
      name: 'Pier days',
      channel: 'email',
      subject: 'Come by',
      message: 'Three days at the pier.',
      audience: 'Everybody',
      budget: { amount: 300, currency: 'EUR' },
      startsAt: '2026-04-01T10:00:00Z',
    },
  },
  partner: {
    begin: { orders: '0', earned: 'demo.money(0)', paid: 'demo.money(0)' },
    make: `return count(36, (number) => {
      const name = \`\${PARTNERS[(number - 1) % PARTNERS.length]}\${number > PARTNERS.length ? \` \${Math.ceil(number / PARTNERS.length)}\` : ''}\`;
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const status = chance.weighted({ active: 7, applied: 2, paused: 1, declined: 1, ended: 1 });
      const works = status !== 'applied' && status !== 'declined';
      const orders = works ? chance.between(4, 200) : 0;
      const earned = orders * chance.between(2, 9);
      const person = demo.world.somebody(chance);
      return {
        id: \`demo:\${number}\`,
        status,
        name,
        logo: drawLogo(name, (number * 47) % 360),
        kind: chance.pick(['affiliate', 'creator', 'agency', 'technology'] as const),
        level: chance.weighted({ registered: 4, silver: 3, gold: 1 }),
        userId: person.id,
        email: \`hello@\${slug}.invalid\`,
        website: \`\${slug}.invalid\`,
        city: chance.pick(['Eastmere', 'Northfield', 'Port Alder', 'Lindenau']),
        country: chance.pick(['AT', 'DE', 'ES', 'CH', 'IT']),
        about: 'We help sellers to be found and stay until everything runs.',
        commission: chance.between(2, 12),
        orders,
        earned: demo.money(earned),
        paid: demo.money(earned * 0.8),
        joinedAt: demo.at(-chance.between(20, 900)),
      };
    });`,
    before: `const PARTNERS = ['Lantern Studio', 'Wexley Connect', 'Yara Makes', 'Pier Pictures', 'Mill Lane Media', 'Orchard Works'];`,
    from: ['drawLogo'],
    problem: 'partnerProblem(after)',
    uses: ['partnerProblem'],
    few: true,
    draft: {
      name: 'Quay Films',
      kind: 'creator',
      level: 'registered',
      userId: 'demo:1',
      email: 'quay@mail.invalid',
      city: 'Port Alder',
      country: 'ES',
      about: 'Films by the sea.',
      commission: 4,
    },
    expects: { status: 'applied', orders: 0 },
  },
};
