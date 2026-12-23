/** What they are like in the demo, like ../sources/demo-entities.mjs. */
const eur = (amount) => ({ amount, currency: 'EUR' });
const DAY = '2027-01-01T00:00:00Z';
const LATER = '2027-03-01T00:00:00Z';

/** `body` returns one, and knows `number`. `rows` is how many there are. */
const make = (rows, body, before = '') =>
  `${before}
    return count(${rows}, (number) => {
      ${body}
    });`;

const person = `demo.world.people[chance.between(0, 79)].id`;
const staff = `chance.pick(demo.world.company.employees).id`;
const company = `chance.pick(demo.world.company.companies).id`;

/** `problem` and `uses` follow from the name. */
const one = (prefix, rest) => ({
  problem: `${prefix}Problem(after)`,
  uses: [`${prefix}Problem`],
  ...rest,
});

export const PLANNED_DEMO_ENTITIES = {
  plan: one('plan', {
    make: `return WORLD_PLANS.map(({ id, name }, index) => ({
      id,
      name,
      status: index < 6 ? ('offered' as const) : chance.pick(['draft', 'retired'] as const),
      summary: chance.happens(0.6) ? 'Cancel whenever you like.' : undefined,
      price: demo.money(chance.between(4, 60)),
      period: chance.weighted({ month: 6, quarter: 1, year: 2 }),
      features: ['Free delivery', 'Member prices', 'Priority help'].slice(0, 1 + (index % 3)),
      trialDays: index % 2 ? 14 : 0,
      subscribers: chance.between(0, 800),
    }));`,
    from: ['WORLD_PLANS'],
    few: true,
    draft: {
      name: 'Weekend box',
      price: eur(12),
      period: 'month',
      features: ['Free delivery'],
      trialDays: 7,
    },
  }),

  subscription: one('subscription', {
    make: make(
      120,
      `const status = chance.weighted({ trial: 1, active: 8, paused: 1, overdue: 1, cancelled: 2 });
      return {
        id: \`demo:\${number}\`,
        status,
        planId: chance.pick(WORLD_PLANS).id,
        userId: ${person},
        price: demo.money(chance.between(4, 60)),
        period: chance.weighted({ month: 6, quarter: 1, year: 2 }),
        quantity: chance.weighted({ 1: 8, 2: 2 }) === '2' ? 2 : 1,
        nextAt: demo.at(chance.between(1, 30)),
        startedAt: demo.at(-chance.between(1, 500)),
        payments: status === 'trial' ? 0 : chance.between(1, 24),
      };`,
    ),
    from: ['WORLD_PLANS'],
    draft: {
      planId: 'demo:1',
      userId: 'demo:1',
      price: eur(12),
      period: 'month',
      quantity: 1,
      nextAt: DAY,
    },
  }),

  asset: one('asset', {
    make: make(
      72,
      `const thing = WORLD_ASSETS[(number - 1) % WORLD_ASSETS.length];
      const dayRate = chance.between(5, 40);
      return {
        id: \`demo:\${number}\`,
        name: number <= WORLD_ASSETS.length ? thing.name : \`\${thing.name} \${Math.ceil(number / WORLD_ASSETS.length)}\`,
        tag: \`AS-\${100 + number}\`,
        status: chance.weighted({ available: 6, out: 3, workshop: 1 }),
        kind: chance.pick(['tool', 'transport', 'event', 'home'] as const),
        storeId: chance.pick(demo.world.company.stores).id,
        dayRate: demo.money(dayRate),
        deposit: demo.money(dayRate * 5),
        condition: chance.weighted({ new: 2, good: 6, worn: 1 }),
        serviceDueAt: chance.happens(0.6) ? demo.at(chance.between(-10, 200)) : undefined,
      };`,
    ),
    from: ['WORLD_ASSETS'],
    draft: {
      name: 'Wheelbarrow',
      tag: 'AS-900',
      kind: 'tool',
      dayRate: eur(6),
      deposit: eur(30),
      condition: 'good',
    },
  }),

  rental: one('rental', {
    make: make(
      110,
      `const status = chance.weighted({ reserved: 3, out: 3, late: 1, returned: 8, cancelled: 1 });
      const from = status === 'reserved' ? chance.between(1, 20) : status === 'out' ? -chance.between(0, 4) : -chance.between(10, 60);
      const price = chance.between(10, 200);
      return {
        id: \`demo:\${number}\`,
        status,
        assetId: chance.pick(WORLD_ASSETS).id,
        userId: ${person},
        from: demo.at(from),
        until: demo.at(status === 'late' ? from + 3 : from + 7),
        price: demo.money(price),
        deposit: demo.money(100),
        returnedAt: status === 'returned' ? demo.at(from + 6) : undefined,
        damage: status === 'returned' && chance.happens(0.1) ? 'A scratch on the lid.' : undefined,
      };`,
    ),
    from: ['WORLD_ASSETS'],
    draft: {
      assetId: 'demo:1',
      userId: 'demo:1',
      from: DAY,
      until: LATER,
      price: eur(30),
      deposit: eur(100),
    },
  }),

  cover: one('cover', {
    make: make(
      90,
      `const status = chance.weighted({ quoted: 1, active: 7, expired: 2, cancelled: 1 });
      const insured = chance.between(5, 50) * 100;
      return {
        id: \`demo:\${number}\`,
        status,
        product: chance.pick(['Parcel cover', 'Breakage cover', 'Theft cover']),
        userId: ${person},
        listingId: chance.happens(0.6) ? chance.pick(demo.world.listings).id : undefined,
        premium: demo.money(chance.between(2, 60)),
        insured: demo.money(insured),
        excess: demo.money(chance.between(0, 10) * 10),
        startsAt: demo.at(status === 'expired' ? -400 : -chance.between(1, 300)),
        endsAt: demo.at(status === 'expired' ? -chance.between(1, 30) : chance.between(10, 300)),
      };`,
    ),
    draft: {
      product: 'Parcel cover',
      userId: 'demo:1',
      premium: eur(5),
      insured: eur(500),
      excess: eur(20),
      startsAt: DAY,
      endsAt: LATER,
    },
  }),

  carrier: one('carrier', {
    make: `return WORLD_CARRIERS.map(({ id, name }, index) => ({
      id,
      name,
      code: name.split(' ').map((word) => word.slice(0, 2).toUpperCase()).join(''),
      status: index < 4 ? ('active' as const) : chance.pick(['setup', 'paused', 'ended'] as const),
      addressId: demo.world.addresses[index].id,
      services: ['Standard', 'Express', 'Bulky goods'].slice(0, 1 + (index % 3)),
      countries: ['AT', 'DE', 'CH'].slice(0, 1 + (index % 3)),
      maxWeight: chance.between(20, 800),
      onTime: chance.between(82, 99),
      tracking: chance.happens(0.8),
    }));`,
    from: ['WORLD_CARRIERS'],
    few: true,
    draft: {
      name: 'Far Shore Post',
      code: 'FSP',
      services: ['Standard'],
      countries: ['ES'],
      maxWeight: 30,
      tracking: true,
    },
  }),

  'rate-card': one('rateCard', {
    make: make(
      66,
      `const zone = chance.pick(['local', 'national', 'abroad'] as const);
      const service = chance.pick(['Standard', 'Express', 'Bulky goods']);
      return {
        id: \`demo:\${number}\`,
        name: \`\${service} \${zone} \${number}\`,
        status: chance.weighted({ draft: 1, active: 6, retired: 2 }),
        carrierId: chance.pick(WORLD_CARRIERS).id,
        service,
        zone,
        base: demo.money(chance.between(3, 30)),
        perKilo: demo.money(chance.between(0, 3)),
        leadDays: chance.between(1, 6),
        validFrom: demo.at(-chance.between(1, 300)),
      };`,
    ),
    from: ['WORLD_CARRIERS'],
    draft: {
      name: 'Letters',
      carrierId: 'demo:1',
      service: 'Standard',
      zone: 'local',
      base: eur(3),
      perKilo: eur(1),
      leadDays: 2,
      validFrom: DAY,
    },
  }),

  'price-list': one('priceList', {
    make: make(
      60,
      `const status = chance.weighted({ draft: 1, active: 6, expired: 2 });
      return {
        id: \`demo:\${number}\`,
        name: \`\${chance.pick(['Wholesale', 'Schools and clubs', 'Dealers'])} \${number}\`,
        status,
        companyId: chance.happens(0.8) ? ${company} : undefined,
        discount: chance.between(0, 30),
        validFrom: demo.at(-chance.between(10, 300)),
        validUntil: status === 'expired' ? demo.at(-chance.between(1, 9)) : undefined,
        entries: count(chance.between(2, 6), (entry) => ({
          product: chance.pick(['Desk lamp', 'City bicycle', 'Office chair', 'Kettle']),
          price: demo.money(chance.between(5, 400)),
          from: entry * 5,
        })),
      };`,
    ),
    draft: {
      name: 'Clubs',
      discount: 5,
      validFrom: DAY,
      entries: [{ product: 'Kettle', price: eur(20), from: 1 }],
    },
  }),

  catalog: one('catalog', {
    make: make(
      60,
      `const first = chance.between(0, demo.world.listings.length - 6);
      return {
        id: \`demo:\${number}\`,
        name: \`\${chance.pick(['Spring collection', 'Office basics', 'Spare parts', 'For schools'])} \${number}\`,
        status: chance.weighted({ draft: 2, published: 6, archived: 1 }),
        summary: chance.happens(0.6) ? 'What sells all year.' : undefined,
        companyId: chance.happens(0.5) ? ${company} : undefined,
        listingIds: demo.world.listings.slice(first, first + chance.between(2, 6)).map(({ id }) => id),
        language: chance.weighted({ en: 3, de: 2, es: 1 }),
        updatedAt: demo.at(-chance.between(0, 90)),
      };`,
    ),
    draft: { name: 'Winter', listingIds: ['demo:1'], language: 'en' },
  }),

  reward: one('reward', {
    make: make(
      60,
      `const status = chance.weighted({ draft: 1, offered: 7, paused: 1, gone: 1 });
      return {
        id: \`demo:\${number}\`,
        title: \`\${chance.pick(['Free delivery', 'A coffee at the counter', 'Ten off an order', 'A canvas bag'])} \${number}\`,
        status,
        points: chance.between(1, 40) * 50,
        kind: chance.pick(['voucher', 'service', 'goods'] as const),
        stock: status === 'gone' ? 0 : chance.between(1, 500),
        redeemed: chance.between(0, 300),
        endsAt: chance.happens(0.3) ? demo.at(chance.between(5, 200)) : undefined,
      };`,
    ),
    draft: {
      title: 'A free repair check',
      points: 300,
      kind: 'service',
      stock: 20,
    },
  }),

  'approval-rule': one('approvalRule', {
    make: make(
      60,
      `const { employees } = demo.world.company;
      const first = number % employees.length;
      return {
        id: \`demo:\${number}\`,
        name: \`\${chance.pick(['Large orders', 'New suppliers', 'Big discounts', 'Refunds'])} \${number}\`,
        status: chance.weighted({ draft: 1, active: 6, paused: 1 }),
        subject: chance.pick(['order', 'purchase', 'discount', 'payment'] as const),
        threshold: demo.money(chance.between(1, 200) * 100),
        approverId: employees[first].id,
        backupId: chance.happens(0.6) ? employees[(first + 1) % employees.length].id : undefined,
        companyId: chance.happens(0.2) ? ${company} : undefined,
        steps: chance.between(1, 3),
      };`,
    ),
    draft: {
      name: 'Gifts',
      subject: 'discount',
      threshold: eur(100),
      approverId: 'demo:3',
      steps: 1,
    },
  }),

  'business-rule': one('businessRule', {
    make: make(
      80,
      `const [name, area, condition, outcome] = chance.pick(RULES);
      return {
        id: \`demo:\${number}\`,
        name: \`\${name} \${number}\`,
        status: chance.weighted({ draft: 1, testing: 1, live: 6, off: 1 }),
        area,
        condition,
        outcome,
        priority: chance.between(1, 100),
        ownerId: ${staff},
        validFrom: chance.happens(0.5) ? demo.at(-chance.between(1, 300)) : undefined,
        matches: chance.between(0, 4000),
      };`,
      `const RULES = [
      ['Free delivery', 'delivery', 'The bag is worth more than 50', 'Delivery costs nothing'],
      ['New sellers', 'trust', 'A seller is new', 'Somebody looks first'],
      ['Never below cost', 'pricing', 'A price is under cost', 'Refuse it'],
      ['Double points', 'rewards', 'It is a birthday', 'Give twice the points'],
    ] as const;`,
    ),
    draft: {
      name: 'Quiet hours',
      area: 'delivery',
      condition: 'It is night',
      outcome: 'Ring nowhere',
      priority: 5,
      ownerId: 'demo:3',
    },
  }),

  certificate: one('certificate', {
    make: make(
      80,
      `const status = chance.weighted({ pending: 2, valid: 7, expired: 2, revoked: 1 });
      const isOfCompany = chance.happens(0.6);
      const holder = chance.pick(demo.world.company.companies);
      const [title, kind] = chance.pick(KINDS);
      return {
        id: \`demo:\${number}\`,
        title: \`\${title} \${number}\`,
        status,
        kind,
        holder: isOfCompany ? holder.name : chance.pick(demo.world.people).name,
        companyId: isOfCompany ? holder.id : undefined,
        issuer: chance.pick(['Eastmere Test Lab', 'Port Alder Chamber', 'Northfield Office']),
        issuedAt: demo.at(-chance.between(100, 600)),
        expiresAt: demo.at(status === 'expired' ? -chance.between(1, 60) : chance.between(1, 600)),
        fileName: chance.happens(0.8) ? \`certificate-\${number}.pdf\` : undefined,
      };`,
      `const KINDS = [['Electrical safety', 'safety'], ['Tax exemption', 'tax'], ['Proof of origin', 'origin'], ['Proof of authenticity', 'authenticity']] as const;`,
    ),
    draft: {
      title: 'Fair wood',
      kind: 'origin',
      holder: 'Harbour Supply',
      issuer: 'Northfield Office',
      issuedAt: DAY,
      expiresAt: LATER,
    },
  }),

  contract: one('contract', {
    make: make(
      80,
      `const status = chance.weighted({ draft: 1, review: 1, signed: 6, ended: 2 });
      return {
        id: \`demo:\${number}\`,
        title: chance.pick(['Delivery agreement', 'Framework for supplies', 'Cleaning of the stores', 'Lease of rooms']),
        number: \`C-\${2000 + number}\`,
        status,
        kind: chance.pick(['supply', 'service', 'sales', 'lease'] as const),
        companyId: ${company},
        ownerId: ${staff},
        value: demo.money(chance.between(10, 900) * 100),
        startsAt: demo.at(-chance.between(100, 500)),
        endsAt: demo.at(status === 'ended' ? -chance.between(1, 60) : chance.between(5, 500)),
        noticeDays: chance.pick([30, 90, 180]),
        renews: chance.happens(0.4),
      };`,
    ),
    begin: { number: '`C-${2000 + number}`' },
    draft: {
      title: 'Window cleaning',
      kind: 'service',
      companyId: 'demo:1',
      ownerId: 'demo:3',
      value: eur(900),
      startsAt: DAY,
      endsAt: LATER,
      noticeDays: 30,
      renews: false,
    },
  }),

  policy: one('policy', {
    make: make(
      60,
      `const [title, area, summary] = POLICIES[(number - 1) % POLICIES.length];
      const round = Math.ceil(number / POLICIES.length);
      return {
        id: \`demo:\${number}\`,
        title: round === 1 ? title : \`\${title}, part \${round}\`,
        status: chance.weighted({ draft: 1, review: 1, published: 7, retired: 1 }),
        area,
        summary,
        ownerId: ${staff},
        version: chance.between(1, 8),
        effectiveAt: demo.at(-chance.between(10, 400)),
        reviewAt: chance.happens(0.6) ? demo.at(chance.between(10, 400)) : undefined,
      };`,
      `const POLICIES = [
      ['Returns', 'buying', 'Fourteen days to send it back.'],
      ['What may be sold', 'selling', 'No weapons and no living animals.'],
      ['Signing in', 'security', 'Two steps to sign in for staff.'],
      ['Time off', 'people', 'Ask two weeks ahead.'],
      ['Photos of goods', 'selling', 'Show the thing itself.'],
      ['Personal data', 'security', 'Keep only what is needed.'],
    ] as const;`,
    ),
    draft: {
      title: 'Gifts from suppliers',
      area: 'people',
      summary: 'Say no politely.',
      ownerId: 'demo:3',
      effectiveAt: DAY,
    },
  }),

  role: one('role', {
    make: make(
      60,
      `const name = chance.pick(['Counter staff', 'Buyer', 'Moderator', 'Bookkeeper', 'Store lead']);
      const { employees } = demo.world.company;
      return {
        id: \`demo:\${number}\`,
        name: \`\${name} \${number}\`,
        status: chance.weighted({ draft: 1, active: 8, retired: 1 }),
        description: chance.happens(0.5) ? 'Given by the team lead.' : undefined,
        permissions: ['selling.orders.view', 'selling.orders.manage', 'operations.reported.view'].slice(0, chance.between(1, 3)),
        memberIds: employees.slice(number % employees.length, (number % employees.length) + 3).map(({ id }) => id),
        ownerId: ${staff},
        sensitive: chance.happens(0.2),
      };`,
    ),
    draft: {
      name: 'Night desk',
      permissions: ['selling.orders.view'],
      memberIds: ['demo:3'],
      ownerId: 'demo:3',
      sensitive: false,
    },
  }),

  incident: one('incident', {
    make: make(
      72,
      `const status = chance.weighted({ open: 2, working: 2, resolved: 8 });
      const [title, area] = chance.pick(WHAT);
      const started = status === 'resolved' ? chance.between(3, 60) : chance.between(0, 3);
      return {
        id: \`demo:\${number}\`,
        title,
        status,
        area,
        severity: chance.weighted({ minor: 6, major: 3, critical: 1 }),
        reporterId: ${staff},
        assigneeId: status === 'open' ? undefined : ${staff},
        startedAt: demo.at(-started),
        resolvedAt: status === 'resolved' ? demo.at(-started + 1) : undefined,
        summary: chance.happens(0.4) ? 'We are finding out more.' : undefined,
      };`,
      `const WHAT = [['Payments are slow', 'system'], ['Water in the cellar', 'building'], ['Wrong labels printed', 'quality'], ['Search finds nothing', 'system']] as const;`,
    ),
    draft: {
      title: 'A door does not close',
      area: 'building',
      severity: 'minor',
      reporterId: 'demo:3',
      startedAt: DAY,
    },
  }),

  experiment: one('experiment', {
    make: make(
      60,
      `const status = chance.weighted({ draft: 1, running: 3, paused: 1, finished: 5 });
      const [name, hypothesis, measure] = chance.pick(IDEAS);
      return {
        id: \`demo:\${number}\`,
        name: \`\${name} \${number}\`,
        status,
        hypothesis,
        measure,
        ownerId: ${staff},
        share: chance.pick([10, 25, 50]),
        lift: status === 'finished' ? chance.between(-8, 15) : undefined,
        startedAt: status === 'draft' ? undefined : demo.at(-chance.between(1, 60)),
      };`,
      `const IDEAS = [
      ['Bigger pictures', 'More people open a listing.', 'Listings opened'],
      ['Shorter checkout', 'Fewer give up half way.', 'Finished checkouts'],
      ['Price with tax first', 'Fewer questions about tax.', 'Questions per order'],
    ] as const;`,
    ),
    draft: {
      name: 'A calmer start page',
      hypothesis: 'People find things faster.',
      measure: 'Searches',
      ownerId: 'demo:3',
      share: 10,
    },
  }),

  goal: one('goal', {
    make: make(
      64,
      `const [title, measure] = chance.pick(GOALS);
      const status = chance.weighted({ 'on-track': 5, 'at-risk': 2, reached: 2, dropped: 1 });
      const target = chance.between(2, 50) * 10;
      return {
        id: \`demo:\${number}\`,
        title: \`\${title} \${number}\`,
        status,
        measure,
        ownerId: ${staff},
        target,
        current: status === 'reached' ? target : chance.between(0, target - 1),
        dueAt: demo.at(chance.between(-20, 200)),
      };`,
      `const GOALS = [['Answer within a day', 'Answers'], ['Fewer returns', 'Returns'], ['More sellers', 'Sellers'], ['Repair more', 'Repairs']] as const;`,
    ),
    uses: ['goalProblem'],
    draft: {
      title: 'Plant trees',
      measure: 'Trees',
      ownerId: 'demo:3',
      target: 100,
      current: 0,
      dueAt: LATER,
    },
  }),

  project: one('project', {
    make: make(
      60,
      `const status = chance.weighted({ planned: 2, running: 5, paused: 1, done: 3, cancelled: 1 });
      const budget = chance.between(20, 900) * 100;
      const progress = status === 'done' ? 100 : status === 'planned' ? 0 : chance.between(5, 95);
      return {
        id: \`demo:\${number}\`,
        name: \`\${chance.pick(['New store', 'Winter campaign', 'Warehouse move', 'New tills'])} \${number}\`,
        status,
        summary: chance.happens(0.5) ? 'Without a day of standstill.' : undefined,
        ownerId: ${staff},
        budget: demo.money(budget),
        spent: demo.money(Math.round((budget * progress) / 100)),
        progress,
        startsAt: demo.at(status === 'planned' ? 10 : -chance.between(30, 200)),
        dueAt: demo.at(status === 'done' ? -5 : chance.between(20, 200)),
      };`,
    ),
    draft: {
      name: 'Repaint the hall',
      ownerId: 'demo:3',
      budget: eur(3000),
      spent: eur(0),
      progress: 0,
      startsAt: DAY,
      dueAt: LATER,
    },
  }),

  release: one('release', {
    make: make(
      60,
      `const status = chance.weighted({ planned: 2, rolling: 1, live: 7, 'rolled-back': 1 });
      return {
        id: \`demo:\${number}\`,
        name: \`\${chance.pick(['Checkout', 'Search', 'Delivery rules', 'Help pages'])} 4.\${number}\`,
        status,
        kind: chance.pick(['app', 'rules', 'content'] as const),
        ownerId: ${staff},
        notes: chance.happens(0.5) ? 'Two faults fixed.' : undefined,
        plannedAt: demo.at(status === 'planned' ? chance.between(1, 30) : -chance.between(0, 60)),
        changes: chance.between(1, 40),
        rolledOut: status === 'live' ? 100 : status === 'rolling' ? chance.pick([10, 25, 50]) : 0,
      };`,
    ),
    draft: {
      name: 'Till 2.0',
      kind: 'app',
      ownerId: 'demo:3',
      plannedAt: DAY,
      changes: 3,
      rolledOut: 0,
    },
  }),

  report: one('report', {
    make: make(
      60,
      `const status = chance.weighted({ draft: 1, published: 7, archived: 1 });
      const [title, topic, summary] = chance.pick(REPORTS);
      return {
        id: \`demo:\${number}\`,
        title: \`\${title} \${number}\`,
        status,
        topic,
        summary,
        schedule: chance.pick(['once', 'weekly', 'monthly'] as const),
        ownerId: ${staff},
        rows: chance.between(5, 4000),
        lastRunAt: status === 'draft' ? undefined : demo.at(-chance.between(0, 30)),
      };`,
      `const REPORTS = [
      ['Sales by week', 'sales', 'What was sold and where.'],
      ['Removed listings', 'trust', 'What was taken down and why.'],
      ['Packaging we used', 'environment', 'How much, and of what.'],
      ['Open invoices', 'finance', 'Who still has to pay.'],
    ] as const;`,
    ),
    draft: {
      title: 'Busy hours',
      topic: 'sales',
      schedule: 'once',
      ownerId: 'demo:3',
    },
  }),

  'sync-run': one('syncRun', {
    make: make(
      90,
      `const status = chance.weighted({ running: 1, succeeded: 8, failed: 1 });
      const read = chance.between(100, 900);
      const started = chance.between(0, 10);
      return {
        id: \`demo:\${number}\`,
        status,
        connectionName: chance.pick(['Old shop', 'Warehouse system', 'Accounting']),
        job: chance.pick(['Listings', 'Stock levels', 'Invoices']),
        direction: chance.pick(['in', 'out'] as const),
        startedAt: demo.at(-started),
        finishedAt: status === 'running' ? undefined : demo.at(-started),
        read,
        changed: chance.between(0, 90),
        failed: status === 'failed' ? chance.between(1, 9) : 0,
        problem: status === 'failed' ? 'The other side did not answer.' : undefined,
      };`,
    ),
    draft: {
      connectionName: 'Old shop',
      job: 'Listings',
      direction: 'in',
      startedAt: DAY,
      read: 10,
      changed: 1,
      failed: 0,
    },
  }),
};
