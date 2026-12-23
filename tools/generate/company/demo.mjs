/**
 * What is special about each of them in the demo, like ../sources/demo-entities.mjs.
 *
 * What several of them mention, such as an item and where it lies, is made once in
 * `demo.world.company`, so the goods of an order exist and the numbers add up.
 */
import { COMPANY_STOCK_DEMO } from './stock-demo.mjs';

export const COMPANY_DEMO_ENTITIES = {
  task: {
    make: `const { company, orders, people, listings, venues } = demo.world;
    const { employees, stores } = company;
    const coming = venues.events.filter(({ startsAt }) => startsAt > demo.at(0));
    return count(140, (number) => {
      const kind = KINDS[(number - 1) % KINDS.length];
      const round = Math.floor((number - 1) / KINDS.length);
      const status = chance.weighted({ open: 6, doing: 3, waiting: 1, done: 6, cancelled: 1 });
      const isDone = status === 'done';
      const due = isDone || status === 'cancelled' ? -chance.between(1, 40) : chance.between(-3, 14);
      const about: Pick<Task, 'title' | 'aboutKind' | 'aboutId'> & { steps: readonly TaskStep[] } = (() => {
        if (kind === 'approve') {
          const { id, title } = listings[(round * 7) % listings.length];
          return { title: \`Approve \${title}\`, aboutKind: 'listing', aboutId: id, steps: stepsOf('Read the text', 'Look at the pictures') };
        }
        if (kind === 'check') {
          const { id, name } = stores[round % stores.length];
          return { title: \`Check the fire exits in \${name}\`, aboutKind: 'store', aboutId: id, steps: stepsOf('Doors', 'Signs', 'Write down what is missing') };
        }
        if (kind === 'prepare' && coming.length) {
          const { id, title } = coming[round % coming.length];
          return { title: \`Set up for \${title}\`, aboutKind: 'venue-event', aboutId: id, steps: stepsOf('Stage', 'Light and sound', 'Seats', 'Signs') };
        }
        if (kind === 'follow-up') {
          if (round % 2) {
            const { id, number: orderNumber } = orders[round * 3];
            return { title: \`Ask how \${orderNumber} went\`, aboutKind: 'order', aboutId: id, steps: [] };
          }
          const { id, name } = people[(round * 7 + 3) % 60];
          return { title: \`Call \${name} back\`, aboutKind: 'user', aboutId: id, steps: [] };
        }
        const [title, ...steps] = chance.pick(OTHERS[kind]);
        return { title, steps: stepsOf(...steps) };
      })();
      return {
        ...about,
        id: \`demo:\${number}\`,
        kind,
        status,
        steps: about.steps.map((step, index) => ({ ...step, done: isDone || (status === 'doing' && index === 0) })),
        note: chance.happens(0.3) ? chance.pick(NOTES) : undefined,
        priority: chance.weighted({ normal: 6, high: 2, low: 2 }),
        assigneeId: status === 'open' && chance.happens(0.5) ? undefined : employees[number % employees.length].id,
        createdById: 'demo:3',
        dueAt: demo.at(due),
        createdAt: demo.at(Math.min(due, 0) - chance.between(1, 12)),
        finishedAt: isDone ? demo.at(due - chance.next()) : undefined,
      };
    });`,
    types: [
      `import type { TaskStep } from '@marketplace/entities/task/model';`,
    ],
    before: `const KINDS = ['approve', 'check', 'prepare', 'follow-up', 'maintenance', 'other'] as const;
    const stepsOf = (...texts: readonly string[]): readonly TaskStep[] => texts.map((text) => ({ text, done: false }));
    const NOTES = ['This can wait until Friday.', 'Ask before you change anything.', 'Take somebody with you.'];
    type Other = readonly [title: string, ...steps: string[]];
    const OTHERS: Readonly<Record<'prepare' | 'maintenance' | 'other', readonly Other[]>> = {
      prepare: [['Write the summer newsletter', 'Choose the pictures', 'Have it read'], ['Plan the open day', 'Ask who comes', 'Order the chairs']],
      maintenance: [['Repair the label printer', 'Find the fault', 'Order the part'], ['Change the lamps in the hall', 'Fetch the ladder']],
      other: [['Put up the winter window'], ['Order new name tags'], ['Describe the new lamps'], ['Tidy up the shared folder', 'Ask who needs what']],
    };`,
    settle: {
      aboutName:
        'item.aboutKind && item.aboutId ? demo.nameOf(item.aboutKind, item.aboutId) : undefined',
      finishedAt:
        "item.status === 'done' ? (item.finishedAt ?? demo.at(0)) : undefined",
    },
    problem: 'taskProblem(after)',
    uses: ['taskProblem'],
    draft: {
      title: 'Sweep the pier',
      kind: 'other',
      priority: 'low',
      createdById: 'demo:3',
      aboutKind: 'store',
      aboutId: 'demo:1',
      steps: [{ text: 'Find a broom', done: false }],
      dueAt: '2026-03-12T12:00:00Z',
    },
    expects: { aboutName: 'Eastmere' },
    tests: `
  it('is only done once every step is, and then says when', async () => {
    const source = setup();
    const { id, steps } = await source.create(draft);

    await expect(source.change(id, { status: 'done' })).rejects.toMatchObject({ status: 409, message: 'There are steps left to do' });
    const done = await source.change(id, { status: 'done', steps: steps.map((step) => ({ ...step, done: true })) });

    expect(done.finishedAt).toBeDefined();
  });`,
  },

  item: {
    make: `const { items } = demo.world.company;
    return items.map(({ id, name, number, barcode, brand, listing }, index) => {
      const status = chance.weighted({ approved: 12, review: 3, draft: 3, retired: 2 });
      const isFinished = status === 'approved' || status === 'retired';
      const has = (often: number) => chance.happens(isFinished ? 0.95 : often);
      const isPart = listing.goods.motif === 'gear';
      return {
        id,
        name,
        number,
        status,
        kind: isPart ? ('part' as const) : index % 16 === 11 ? ('set' as const) : ('single' as const),
        barcode: has(0.6) ? barcode : undefined,
        brand: has(0.7) ? brand : undefined,
        // Somebody read it before they said yes.
        description: status === 'approved' || has(0.5) ? listing.description : undefined,
        categoryId: listing.categoryId,
        pictures: has(0.6) ? listing.pictures : [],
        price: listing.price,
        weight: has(0.6) ? chance.between(2, 90) * 100 : undefined,
        updatedAt: demo.at(-chance.mostlyLow(0.1, 90)),
      };
    });`,
    settle: {
      missing: 'missingItemDetails(item)',
      completeness: 'itemCompleteness(item)',
    },
    problem: 'itemProblem(after)',
    uses: ['itemCompleteness', 'itemProblem', 'missingItemDetails'],
    draft: {
      name: 'Pier lantern',
      number: 'N-9001',
      kind: 'single',
      categoryId: 'demo:1',
      pictures: [],
      price: { amount: 40, currency: 'EUR' },
    },
    expects: { completeness: 0 },
    tests: `
  it('is more complete with every detail', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    const after = await source.change(id, { brand: 'Velmora', description: 'It glows.' });

    expect(after).toMatchObject({ completeness: 40, missing: ['A picture', 'A barcode', 'The weight'] });
    await expect(source.change(id, { barcode: '123' })).rejects.toMatchObject({ status: 409 });
  });

  it('has nothing in it that breaks a rule', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(items.map(itemProblem).filter(Boolean)).toEqual([]);
  });`,
  },

  store: {
    make: `return demo.world.company.stores.map(({ id, name, status, city, street, managerId }, index) => ({
      id,
      name,
      status,
      managerId,
      street,
      picture: draw({ motif: 'house', hue: (index * 73) % 360, view: index % 3, alt: name }),
      postalCode: city.postalCode,
      city: city.name,
      country: city.country,
      phone: \`+447700902\${100 + index}\`,
      coordinates: city.coordinates,
      timeZone: city.country === 'ES' ? 'Europe/Madrid' : 'Europe/Vienna',
      hours: DAYS.slice(0, index % 3 ? 6 : 5).map((weekday) => ({
        weekday,
        opens: index % 2 ? '09:00' : '10:00',
        closes: weekday === 6 ? '16:00' : index % 2 ? '18:30' : '19:00',
      })),
      closures: [
        { from: demo.at(12 + index).slice(0, 10), reason: 'Stocktaking' },
        { from: demo.at(40).slice(0, 10), until: demo.at(42).slice(0, 10), reason: 'Holidays' },
      ],
      services: index % 3 === 2 ? SERVICES.slice(0, 2) : SERVICES,
      area: chance.between(8, 60) * 10,
      note: index === 1 ? 'The entrance is in the yard.' : status === 'on-a-break' ? 'New floors. Back in four weeks.' : undefined,
      openedAt: status === 'planned' ? undefined : demo.at(-chance.between(200, 4_000)),
    }));`,
    before: `/** Closed on Sundays, and some of them on Saturdays. */
    const DAYS = [1, 2, 3, 4, 5, 6];
    const SERVICES = ['Pick up orders', 'Return things', 'Repairs', 'Trade in'];`,
    from: ['draw'],
    settle: {
      openedAt:
        "item.openedAt ?? (item.status === 'open' ? demo.at(0) : undefined)",
    },
    problem: 'storeProblem(after)',
    uses: ['storeProblem'],
    few: true,
    draft: {
      name: 'The pier',
      managerId: 'demo:3',
      street: '3 Ferry Quay',
      postalCode: '30150',
      city: 'Port Alder',
      country: 'ES',
      phone: '+00 555 0199',
      coordinates: { latitude: 47.2, longitude: 9.6 },
      timeZone: 'Europe/Vienna',
      hours: [],
      closures: [],
      services: [],
      area: 40,
    },
    tests: `
  it('opens once it says when', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'open' })).rejects.toMatchObject({ status: 409 });
    const open = await source.change(id, { status: 'open', hours: [{ weekday: 1, opens: '09:00', closes: '18:00' }] });

    expect(open.openedAt).toBe('2026-03-09T12:00:00.000Z');
  });`,
  },

  segment: {
    few: true,
    make: `return SEGMENTS.map(([name, description, status, match, ...conditions], index) => {
      const asked = conditions.map(([fact, compare, value]) => ({ fact, compare, value }));
      const size = sizeOf(demo, { match, conditions: asked });
      return {
        id: \`demo:\${index + 1}\`,
        name,
        description,
        status,
        match,
        conditions: asked,
        size,
        sizeBefore: Math.max(0, size + chance.between(-4, 3)),
        ownerId: demo.world.company.employees[index % 3].id,
        updatedAt: demo.at(-chance.between(1, 90)),
      };
    });`,
    before: `type Condition = readonly [fact: string, compare: string, value: string];
    const SEGMENTS: readonly (readonly [
      name: string,
      description: string,
      status: Segment['status'],
      match: Segment['match'],
      ...conditions: Condition[],
    ])[] = [
      ['Regulars', 'People who hear about new things first.', 'active', 'all', ['orders', 'at-least', '3']],
      ['Gone quiet', 'A small reason to come back.', 'active', 'all', ['orders', 'at-least', '1'], ['daysSinceOrder', 'at-least', '60']],
      ['Bought once', 'How was it? Do you need anything else?', 'active', 'all', ['orders', 'at-least', '1'], ['orders', 'at-most', '1']],
      ['Big spenders', 'They get a call instead of a letter.', 'active', 'all', ['spent', 'at-least', '1000']],
      ['Never ordered', 'They have an account and nothing else yet.', 'active', 'all', ['orders', 'at-most', '0'], ['role', 'is', 'member']],
      ['People who sell too', 'They know us from both sides.', 'paused', 'all', ['role', 'is', 'seller'], ['orders', 'at-least', '1']],
      ['Just been here', 'Leave them alone for a while.', 'active', 'all', ['daysSinceOrder', 'at-most', '14']],
      ['Often or a lot', 'Either is good.', 'draft', 'any', ['orders', 'at-least', '4'], ['spent', 'at-least', '2000']],
      ['Spring visitors', 'From last year’s open day.', 'archived', 'any', ['orders', 'at-least', '2']],
      ['Something new', 'Not decided yet.', 'draft', 'all'],
    ];

    /** What the made-up world knows about everybody in it. */
    const factsOf = (demo: DemoStart): readonly SegmentFacts[] =>
      demo.world.people.map(({ id, city, role }) => {
        const orders = demo.world.orders.filter(({ buyerId, status }) => buyerId === id && status !== 'cancelled');
        const last = orders.map(({ placedAt }) => placedAt).sort().at(-1);
        return {
          orders: orders.length,
          spent: orders.reduce((sum, { total }) => sum + total.amount, 0),
          daysSinceOrder: last ? Math.floor((Date.parse(demo.at(0)) - Date.parse(last)) / 86_400_000) : undefined,
          city: city.name,
          role,
        };
      });

    /** How many people belong to it today. */
    export const sizeOf = (demo: DemoStart, segment: Pick<Segment, 'match' | 'conditions'>): number =>
      factsOf(demo).filter((facts) => isInSegment(segment, facts)).length;`,
    settle: {
      size: 'sizeOf(demo, item)',
      updatedAt: 'item.updatedAt ?? demo.at(0)',
    },
    problem: 'segmentProblem(after)',
    shares: ['sizeOf'],
    types: [
      "import { type SegmentFacts, isInSegment } from '@marketplace/entities/segment/model';",
    ],
    uses: ['segmentProblem'],
    draft: {
      name: 'Friends of the harbour',
      match: 'all',
      conditions: [{ fact: 'orders', compare: 'at-least', value: '1' }],
      ownerId: 'demo:3',
    },
    tests: `
  it('counts who belongs to it', async () => {
    const source = setup();
    const { id, size } = await source.create(draft);

    expect(size).toBeGreaterThan(0);
    expect(await source.change(id, { conditions: [] })).toMatchObject({ size: 0 });
    await expect(source.change(id, { status: 'active' })).rejects.toMatchObject({ status: 409 });
  });

  it('has somebody in every one that is in use', async () => {
    const { items } = await setup().list({ filters: { status: 'active' } });

    expect(items.filter(({ size }) => !size).map(({ name }) => name)).toEqual([]);
  });`,
  },

  ...COMPANY_STOCK_DEMO,
};
