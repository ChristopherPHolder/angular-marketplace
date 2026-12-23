/** What is special about each of them in the demo, like ../sources/demo-entities.mjs. */
export const PLATFORM_DEMO_ENTITIES = {
  workflow: {
    few: true,
    make: `return WORLD_WORKFLOWS.map(({ runs, version, status, ...one }) => {
      const ownerId = OWNERS[one.team];
      const changed = chance.between(1, 40);
      const [last] = runDays({ id: one.id, runs }, 1);
      return {
        ...one,
        status,
        version,
        ownerId,
        limitPerHour: chance.pick([30, 60, 100]),
        versions: count(version, (number) => ({
          number,
          note: number === 1 ? 'The first one' : chance.pick(NOTES),
          publishedById: ownerId,
          publishedByName: demo.nameOf('user', ownerId),
          publishedAt: demo.at(-(changed + (version - number) * 34)),
          // Older ones only differ in what they were called for: the demo starts with one definition each.
          definition: one.definition,
        })),
        runs: runs * (3 + (changed % 5)),
        successRate: runs ? chance.pick([100, 99, 98, 97, 96, 91, 84]) : 0,
        lastRunAt: last === undefined ? undefined : demo.at(-last),
        updatedAt: demo.at(-changed),
      };
    });`,
    before: `/** Somebody of the staff looks after what each team needs. */
    const OWNERS = { orders: 'demo:3', stock: 'demo:27', customers: 'demo:3', money: 'demo:54', content: 'demo:27' };
    const NOTES = ['A higher limit', 'Asks somebody, too', 'Nicer words', 'Fewer steps'];`,
    from: ['WORLD_WORKFLOWS', 'runDays'],
    uses: ['workflowProblem'],
    problem: 'workflowProblem(after)',
    draft: {
      name: 'Say hello',
      kind: 'flow',
      team: 'customers',
      ownerId: 'demo:3',
      definition: { steps: [], links: [] },
      limitPerHour: 30,
      minutesSaved: 2,
    },
    expects: { version: 0, runs: 0 },
    tests: `
  it('is only switched on once it was published', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'on' })).rejects.toMatchObject({ status: 409 });
  });`,
  },

  'workflow-run': {
    make: `const now = demo.now();
    const all = WORLD_WORKFLOWS.filter(({ kind, runs }) => kind === 'flow' && runs > 0).flatMap((workflow) => {
      const trigger = workflow.trigger ?? 'by-hand';
      return runDays(workflow, Math.min(12, workflow.runs)).map((day, index) => {
        const { values, daysAgo = day, ...about } = whatHappened(trigger, index, demo, chance);
        const startedAt = demo.at(-daysAgo);
        return {
          workflowId: workflow.id,
          version: workflow.version,
          startedBy: trigger,
          ...about,
          isTest: false,
          depth: 0,
          startedAt,
          ...walk(workflow, values, new Date(startedAt), now, chance),
        };
      });
    });
    return all
      .sort((one, other) => one.startedAt.localeCompare(other.startedAt))
      .map((run, index) => ({ ...run, id: \`demo:\${index + 1}\`, number: \`R-\${5_001 + index}\` }));`,
    from: ['WORLD_WORKFLOWS', 'runDays'],
    types: [
      `import { walk } from './walk';`,
      `import { whatHappened } from './what-happened';`,
    ],
    begin: { number: '`R-${5_000 + number}`' },
    draft: { workflowId: 'demo:1', startedBy: 'order.placed', isTest: false },
    tests: `
  it('tells the whole way of a run, one step after the other', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    for (const { steps, status, values } of items) {
      expect(steps[0].type).toBe('trigger');
      const text = JSON.stringify(steps.map(({ input }) => input));
      expect(text, JSON.stringify(values)).not.toMatch(/\\{\\w+\\}/);
      const last = steps[steps.length - 1];
      expect(['running', 'waiting', 'failed'].includes(status) ? last.result : 'done').toBe(status === 'done' ? 'done' : status);
    }
    expect(new Set(items.map(({ status }) => status)).size).toBeGreaterThan(2);
  });`,
  },

  app: {
    few: true,
    make: `return WORLD_APPS.map(({ price, ...app }, index) => {
      const status = STATUS[index] ?? 'live';
      const slug = app.name.toLowerCase().replace(/ /g, '-');
      const version = status === 'live' || status === 'paused' ? chance.between(1, 6) : 0;
      const isOut = version > 0;
      return {
        ...app,
        status,
        description: \`\${app.summary}. Made for people who sell every day and have better things to do. Set up in five minutes, and you can take it out again at any time.\`,
        logo: drawLogo(app.name, (index * 67) % 360),
        pictures: [draw({ motif: 'screen', hue: (index * 67) % 360, alt: app.name })],
        developerId: DEVELOPERS[index % DEVELOPERS.length],
        pricing: price === undefined ? ('free' as const) : app.category === 'shipping' ? ('usage' as const) : ('monthly' as const),
        price: price === undefined ? undefined : demo.money(price),
        website: \`https://\${slug}.invalid\`,
        privacyAddress: status === 'rejected' ? undefined : \`https://\${slug}.invalid/privacy\`,
        supportEmail: \`help@\${slug}.invalid\`,
        version,
        versions: count(version, (number) => ({
          number,
          note: number === 1 ? 'The first one' : chance.pick(NOTES),
          // The last version of every third app wants one thing more than the one before.
          permissions: number === version && index % 3 === 0 ? app.permissions : app.permissions.slice(0, Math.max(1, app.permissions.length - (index % 3 === 0 ? 1 : 0))),
          publishedAt: demo.at(-(version - number + 1) * 41),
        })),
        installs: isOut ? Math.round(chance.mostlyLow(20, 3_800)) : 0,
        rating: isOut ? chance.pick([3.8, 4.2, 4.4, 4.6, 4.8]) : 0,
        reviews: isOut ? chance.between(6, 280) : 0,
        reviewNote: status === 'rejected' ? 'The privacy notice is missing.' : undefined,
        updatedAt: demo.at(-chance.between(1, 60)),
      };
    });`,
    before: `/** Those that aren't in the store. */
    const STATUS: Partial<Record<number, 'draft' | 'review' | 'rejected' | 'paused'>> = { 8: 'review', 10: 'review', 12: 'draft', 13: 'rejected', 14: 'paused' };
    const DEVELOPERS = ['demo:2', 'demo:12', 'demo:21', 'demo:33'];
    const NOTES = ['Faster', 'Works with returns', 'Speaks German', 'A calmer look', 'Fewer clicks'];`,
    from: ['WORLD_APPS', 'draw', 'drawLogo'],
    uses: ['appProblem'],
    problem: 'appProblem(after)',
    draft: {
      name: 'Tide Table',
      summary: 'Knows when the boat can leave',
      description: 'It asks the harbour.',
      category: 'shipping',
      developerId: 'demo:2',
      permissions: ['orders.read'],
      pricing: 'free',
      supportEmail: 'help@tide-table.invalid',
      places: ['order'],
      pictures: [],
    },
    expects: { version: 0, installs: 0 },
  },

  'installed-app': {
    few: true,
    make: `return INSTALLED.map(([appNumber, status], index) => {
      const app = WORLD_APPS[appNumber - 1];
      const asks = status === 'asks';
      return {
        id: \`demo:\${index + 1}\`,
        status,
        appId: app.id,
        installedById: chance.pick(['demo:3', 'demo:27', 'demo:54']),
        version: chance.between(1, 3),
        permissions: asks ? app.permissions.slice(0, 1) : app.permissions,
        askedFor: asks ? app.permissions.slice(1) : [],
        settings: {},
        requests: status === 'active' ? chance.between(40, 8_000) : 0,
        installedAt: demo.at(-chance.between(20, 300)),
        lastUsedAt: status === 'active' ? demo.at(-chance.next()) : demo.at(-chance.between(9, 60)),
      };
    });`,
    before: `/** The number of the app and how it is doing. */
    const INSTALLED = [[1, 'active'], [2, 'active'], [4, 'asks'], [3, 'active'], [7, 'paused'], [13, 'active'], [6, 'removed']] as const;`,
    from: ['WORLD_APPS'],
    draft: {
      appId: 'demo:8',
      installedById: 'demo:3',
      permissions: ['orders.read'],
      settings: {},
    },
    expects: { askedFor: [], requests: 0 },
  },

  'api-key': {
    few: true,
    make: `return WORLD_KEYS.map((key, index) => {
      const isOld = index === WORLD_KEYS.length - 1;
      return {
        ...key,
        status: isOld ? ('revoked' as const) : ('active' as const),
        // Nobody can sign in with these: what a key really is was only shown once, before the demo began.
        hint: \`mk_\${key.mode}_\${chance.between(10, 99)}…\${chance.between(4096, 65535).toString(16)}\`,
        addresses: index === 3 ? ['203.0.113.7'] : [],
        requestsPerMinute: chance.pick([60, 120, 300]),
        requests: isOld ? 0 : chance.between(20, 7_000),
        createdAt: demo.at(-chance.between(30, 150)),
        expiresAt: key.mode === 'live' ? demo.at(index === 1 ? 6 : chance.between(60, 200)) : undefined,
        lastUsedAt: demo.at(isOld ? -80 : -chance.next() * 2),
      };
    });`,
    from: ['WORLD_KEYS'],
    // Only the server for developers knows the key itself, and only while it makes one.
    begin: { hint: '`mk_${draft.mode}_…`' },
    uses: ['apiKeyProblem'],
    problem: 'apiKeyProblem(after, demo.now())',
    draft: {
      name: 'A first try',
      ownerId: 'demo:2',
      mode: 'test',
      scopes: ['listings.read'],
      addresses: [],
      requestsPerMinute: 60,
    },
    expects: { requests: 0 },
  },

  webhook: {
    few: true,
    make: `return WORLD_WEBHOOKS.map((webhook, index) => ({
      ...webhook,
      status: index === 5 ? ('failing' as const) : index === 2 ? ('paused' as const) : ('active' as const),
      secretHint: \`whs_…\${chance.between(4096, 65535).toString(16)}\`,
      failuresInARow: index === 5 ? 14 : 0,
      successRate: index === 5 ? 61 : chance.between(96, 100),
      lastDeliveryAt: demo.at(-chance.next() * 2),
      createdAt: demo.at(-chance.between(40, 300)),
    }));`,
    from: ['WORLD_WEBHOOKS'],
    begin: { secretHint: "'whs_…'", successRate: '100' },
    uses: ['webhookProblem'],
    problem: 'webhookProblem(after)',
    draft: {
      name: 'Ring the bell',
      address: 'https://bell.invalid/ring',
      ownerId: 'demo:3',
      topics: ['order.placed'],
    },
    expects: { failuresInARow: 0 },
    tests: `
  it('never sends anything to our own network', async () => {
    await expect(setup().create({ ...draft, address: 'https://127.0.0.1/keys' })).rejects.toMatchObject({ status: 409 });
  });`,
  },

  'webhook-delivery': {
    make: `return count(90, (number) => {
      const webhook = chance.pick(WORLD_WEBHOOKS);
      const topic = chance.pick(webhook.topics);
      const minutesAgo = Math.round((number - 0.5) ** 1.9 * 1.7);
      const isDown = webhook.name === 'The old till';
      const status = isDown ? (minutesAgo > 1_000 ? ('failed' as const) : ('retrying' as const)) : ('delivered' as const);
      const createdAt = -minutesAgo / 1_440;
      // As long as it isn't given up, only what had time to happen has happened.
      const tries = isDown ? WAITS.filter((wait) => wait <= minutesAgo) : chance.happens(0.1) && minutesAgo > 1 ? WAITS.slice(0, 2) : WAITS.slice(0, 1);
      const order = chance.pick(demo.world.orders);
      return {
        id: \`demo:\${number}\`,
        status,
        webhookId: webhook.id,
        topic,
        body: { topic, id: order.id, number: order.number, total: order.total.amount, currency: order.total.currency },
        attempts: tries.map((wait, index) => {
          const isLast = index === tries.length - 1;
          const arrived = !isDown && isLast;
          return { at: demo.at(createdAt + wait / 1_440), statusCode: arrived ? 200 : 503, milliseconds: arrived ? chance.between(60, 700) : chance.between(900, 9_000), answer: arrived ? 'ok' : 'Service unavailable' };
        }),
        nextAttemptAt: status === 'retrying' ? demo.at(createdAt + (WAITS[tries.length] ?? 1_440) / 1_440) : undefined,
        createdAt: demo.at(createdAt),
      };
    });`,
    before: `/** How many minutes after the first attempt each of them is. */
    const WAITS = [0, 1, 6, 36, 156, 876];`,
    from: ['WORLD_WEBHOOKS'],
    draft: {
      webhookId: 'demo:1',
      topic: 'order.placed',
      body: { topic: 'order.placed' },
    },
    expects: { attempts: [] },
  },

  'api-request': {
    make: `const keys = WORLD_KEYS.slice(0, -1);
    return count(150, (number) => {
      const key = chance.pick(keys);
      const [method, path, scope, answer] = chance.pick(CALLS);
      const may = key.scopes.includes(scope);
      const statusCode = !may ? 403 : chance.weighted({ 200: 40, 404: 2, 422: 2, 429: 1, 500: 1 });
      const code = Number(statusCode);
      const id = \`demo:\${chance.between(1, 90)}\`;
      return {
        id: \`demo:\${number}\`,
        method,
        path: path.replace('{id}', id),
        keyId: key.id,
        ownerId: key.ownerId,
        statusCode: code,
        milliseconds: chance.between(8, code === 500 ? 3_000 : 240),
        question: method === 'GET' ? (path.includes('{id}') ? undefined : { pageSize: 20 }) : { status: 'preparing' },
        answer: code < 400 ? { ...answer } : undefined,
        problem: PROBLEMS[code],
        at: demo.at(-((number - 0.6) ** 1.6) / 1_440),
      };
    });`,
    before: `const CALLS = [
      ['GET', '/v1/listings', 'listings.read', { total: 180 }],
      ['GET', '/v1/listings', 'listings.read', { total: 180 }],
      ['GET', '/v1/listings/{id}', 'listings.read', { found: 1 }],
      ['GET', '/v1/orders', 'orders.read', { total: 120 }],
      ['GET', '/v1/orders/{id}', 'orders.read', { found: 1 }],
      ['PUT', '/v1/orders/{id}', 'orders.write', { changed: 1 }],
      ['PUT', '/v1/listings/{id}', 'listings.write', { changed: 1 }],
    ] as const;
    const PROBLEMS: Partial<Record<number, string>> = {
      403: 'This key may not do that',
      404: 'There is nothing with this id',
      422: 'The status isn’t one we know',
      429: 'Too many requests in this minute',
      500: 'Something went wrong on our side',
    };`,
    from: ['WORLD_KEYS'],
    draft: {
      method: 'GET',
      path: '/v1/listings',
      keyId: 'demo:2',
      ownerId: 'demo:2',
      statusCode: 200,
      milliseconds: 40,
      at: '2026-03-09T12:00:00Z',
    },
  },
};
