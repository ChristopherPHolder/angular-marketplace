/**
 * What is special about each of them in the demo, like ../sources/demo-entities.mjs.
 *
 * The first articles are the guides people find in the shop: change one of them, and
 * the guide changes as well.
 */
const LANGUAGES = `/** What the market writes in, and what it is translated to. */
    const LANGUAGES = ['en', 'de', 'es'] as const;`;

export const CONTENT_DEMO_ENTITIES = {
  article: {
    make: `const { categories, language } = demo.world;
    const { name } = demo.configuration;
    const types = categories.filter(({ parentId }) => !parentId);
    const others = LANGUAGES.filter((one) => one !== language);
    const guides = count(GUIDES, (number) => {
      const { name: label, goods } = types[(number - 1) % types.length];
      const round = Math.floor((number - 1) / types.length);
      const inLanguage = (language: (typeof LANGUAGES)[number]) => {
        const guide = guideAbout({ goods, label, language }, round);
        const picture = draw({ motif: goods.motif, hue: (number * 41) % 360, view: number % 2, alt: guide.title });
        return { ...guide, kind: 'guide' as const, picture, body: guideBlocks(guide, picture), figures: [], customerName: undefined };
      };
      return { own: inLanguage(language), translated: others.map((other) => ({ language: other, ...inLanguage(other) })), guideId: \`demo:\${number}\` };
    });
    const { name: label, goods } = types[0];
    const company = count(MADE_UP_ARTICLES, (number) => {
      const inLanguage = (language: (typeof LANGUAGES)[number]) => articleAbout({ name, goods, label, language }, number - 1);
      return { own: inLanguage(language), translated: others.map((other) => ({ language: other, ...inLanguage(other) })), guideId: undefined };
    });
    const known = new Set<string>();
    return [...guides, ...company].map(({ own, translated, guideId }, index): ArticleRecord => {
      const { kind, title, summary, picture, body, topic, customerName, figures } = own;
      // Pages, guides and what the press got are online from the start: people find them in the shop.
      const status = guideId || kind === 'page' || kind === 'press-release' ? 'published' : chance.weighted({ published: 6, draft: 2, scheduled: 2, archived: 1 });
      const isOut = status === 'published' || status === 'archived';
      const publishedAt = isOut ? -chance.mostlyLow(2, 300) : undefined;
      const words = { title, summary, picture, body };
      const isChanged = status === 'published' && index % 7 === 3;
      const stamp = articleStamp(words);
      return {
        ...words,
        id: \`demo:\${index + 1}\`,
        kind,
        status,
        topic,
        customerName,
        figures,
        guideId,
        language,
        slug: slugFor(title, known),
        tags: [topic.toLowerCase()],
        authorId: chance.pick(WRITERS),
        reviewerId: isOut ? 'demo:3' : undefined,
        stage: isOut && !isChanged ? 'approved' : status === 'scheduled' ? 'approved' : chance.weighted({ writing: 3, review: 2 }),
        changes: isChanged ? { ...words, summary: \`\${summary} \${ADDED[language]}\` } : undefined,
        translations: translated
          .filter(() => chance.happens(0.75))
          .map((one) => ({
            language: one.language,
            title: one.title,
            summary: one.summary,
            body: one.body,
            basedOn: chance.happens(0.8) ? stamp : 'older',
            checked: chance.happens(0.75),
          })),
        posts: kind === 'social' ? [{ channel: 'short', text: summary }, { channel: 'pictures', text: \`\${title}. \${summary}\` }] : [],
        searchTitle: chance.happens(0.5) ? title : undefined,
        searchDescription: chance.happens(0.5) ? summary : undefined,
        keyword: chance.happens(0.4) ? topic.toLowerCase() : undefined,
        unlisted: false,
        publishAt: status === 'scheduled' ? demo.at(chance.between(1, 20)) : undefined,
        publishedAt: publishedAt === undefined ? undefined : demo.at(publishedAt),
        updatedAt: demo.at(Math.max(publishedAt ?? -40, -chance.mostlyLow(0.2, 40))),
        views: isOut ? Math.round(chance.mostlyLow(30, 9_000)) : 0,
      };
    });`,
    before: `${LANGUAGES}
    /** So many of the guides in the shop are kept here as well. */
    const GUIDES = 40;
    /** People who work for the market. */
    const WRITERS = ['demo:3', 'demo:27', 'demo:54'];
    const ADDED = { en: 'Now with pictures.', de: 'Jetzt mit Bildern.', es: 'Ahora con fotos.' };

    /** For addresses. Two articles with the same title still have one each. */
    function slugFor(title: string, known: Set<string>): string {
      const plain = title.toLowerCase().replace(/[^\\p{L}\\d]+/gu, '-').replace(/^-+|-+$/g, '');
      let slug = plain;
      for (let number = 2; known.has(slug); number++) slug = \`\${plain}-\${number}\`;
      known.add(slug);
      return slug;
    }`,
    from: [
      'MADE_UP_ARTICLES',
      'articleAbout',
      'draw',
      'guideAbout',
      'guideBlocks',
    ],
    types: [
      `import { articleStamp } from '@marketplace/entities/article/model';`,
    ],
    settle: {
      publishedAt:
        "item.publishedAt ?? (item.status === 'published' ? demo.at(0) : undefined)",
      changes:
        'item.changes && articleStamp(item.changes) !== articleStamp(item) ? item.changes : undefined',
    },
    problem: 'articleProblem(after) ?? taken(after)',
    helpers: `/** Two pages can't have the same address. */
  const taken = ({ id, slug, kind }: Article) =>
    table.all().some((one) => one.id !== id && one.slug === slug && one.kind === kind) ? 'Another one has this address already' : undefined;`,
    uses: ['articleProblem', 'articleStamp'],
    draft: {
      kind: 'news',
      title: 'The pier is open',
      slug: 'pier-is-open',
      summary: 'Bring a coat.',
      body: [{ id: 'b1', kind: 'heading', title: 'Come early', level: 2 }],
      topic: 'Company',
      tags: [],
      language: 'en',
      authorId: 'demo:3',
      stage: 'writing',
      translations: [],
      figures: [],
      posts: [],
      unlisted: false,
    },
    expects: { views: 0 },
    tests: `
  it('keeps changes until they are published, and says when that was', async () => {
    const source = setup();
    const { id } = await source.create({ ...draft, status: 'published' } as ArticleDraft);
    const changes = { title: 'The pier is closed', summary: 'Too windy.', body: draft.body };

    const waiting = await source.change(id, { changes });
    const online = await source.change(id, publishArticle(waiting));

    expect(waiting).toMatchObject({ title: draft.title, changes });
    expect(online).toMatchObject({ title: 'The pier is closed', changes: undefined });
    expect(online.publishedAt).toBeDefined();
  });

  it('has one address for each', async () => {
    const source = setup();
    await source.create(draft);

    await expect(source.create(draft)).rejects.toMatchObject({ status: 409, message: 'Another one has this address already' });
  });

  it('has nothing in it that breaks a rule', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(items.map(articleProblem).filter(Boolean)).toEqual([]);
  });`,
    testUses: ['articleProblem', 'publishArticle'],
  },

  'message-template': {
    make: `const { language } = demo.world;
    const { name } = demo.configuration;
    return count(MADE_UP_MESSAGES, (number) => {
      const message = messageAbout(language, number - 1);
      const status = number <= 3 ? 'active' : chance.weighted({ active: 7, draft: 2, review: 1, paused: 1 });
      const isSent = status === 'active' || status === 'paused';
      const isUsual = message.purpose === 'order' || message.purpose === 'account';
      return {
        ...message,
        id: \`demo:\${number}\`,
        status,
        language,
        look: { width: 600, background: '#f3f2ee', paper: '#ffffff', accent: '#1f4e5f', rounded: true },
        senderName: name,
        replyTo: message.channel === 'email' ? \`hello@\${demo.configuration.market}.invalid\` : undefined,
        ownerId: chance.pick(['demo:3', 'demo:27', 'demo:54']),
        sent: isSent ? Math.round(chance.mostlyLow(200, 60_000)) : 0,
        opened: isSent ? chance.between(isUsual ? 55 : 18, isUsual ? 82 : 42) : 0,
        clicked: isSent ? chance.between(isUsual ? 12 : 1, isUsual ? 34 : 9) : 0,
        updatedAt: demo.at(-chance.mostlyLow(1, 200)),
      };
    });`,
    from: ['MADE_UP_MESSAGES', 'messageAbout'],
    problem: 'messageProblem(after)',
    uses: ['messageProblem'],
    few: true,
    draft: {
      name: 'The pier is closed',
      purpose: 'news',
      channel: 'email',
      topic: 'pier.closed',
      subject: 'Not today',
      blocks: [{ id: 'b1', kind: 'heading', title: 'Too windy', level: 2 }],
      look: {
        width: 600,
        background: '#eeeeee',
        paper: '#ffffff',
        accent: '#1f4e5f',
        rounded: false,
      },
      senderName: 'Harbour',
      language: 'en',
      ownerId: 'demo:3',
    },
    expects: { sent: 0, opened: 0 },
    tests: `
  it('has nothing in it that breaks a rule', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(items.map(messageProblem).filter(Boolean)).toEqual([]);
  });`,
    testUses: ['messageProblem'],
  },

  form: {
    make: `const { language } = demo.world;
    return count(MADE_UP_FORMS, (number) => {
      const form = formAbout(language, number - 1);
      const status = form.answers || form.kind === 'content-type' ? 'open' : 'draft';
      return {
        ...form,
        id: \`demo:\${number}\`,
        status,
        language,
        needsAccount: false,
        once: form.kind === 'poll' || form.kind === 'survey',
        opensAt: form.kind === 'form' || status === 'draft' ? undefined : demo.at(-45),
        closesAt: form.kind === 'survey' || form.kind === 'poll' ? demo.at(status === 'draft' ? 60 : 24) : undefined,
        ownerId: chance.pick(['demo:3', 'demo:27', 'demo:54']),
        opened: Math.round(form.answers * (1.2 + chance.next())),
        updatedAt: demo.at(-chance.between(1, 60)),
      };
    });`,
    from: ['MADE_UP_FORMS', 'formAbout'],
    problem: 'formProblem(after)',
    uses: ['formProblem'],
    few: true,
    draft: {
      name: 'Rent a boat',
      kind: 'form',
      questions: [{ name: 'day', label: 'Which day?', type: 'date' }],
      button: 'Ask',
      thanks: 'See you soon.',
      language: 'en',
      needsAccount: false,
      once: false,
      ownerId: 'demo:3',
    },
    expects: { answers: 0 },
    tests: `
  it('has nothing in it that breaks a rule', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(items.map(formProblem).filter(Boolean)).toEqual([]);
  });`,
    testUses: ['formProblem'],
  },

  'form-answer': {
    make: `const { language, people } = demo.world;
    let total = 0;
    return count(MADE_UP_FORMS, (number) => number).flatMap((number) => {
      const { questions, answers, kind } = formAbout(language, number - 1);
      return count(answers, () => {
        const person = people[chance.between(0, people.length - 1)];
        const isKnown = chance.happens(0.6);
        const sent = chance.mostlyLow(0.1, 44);
        const values = answersTo(questions, language, chance, person);
        return {
          id: \`demo:\${++total}\`,
          formId: \`demo:\${number}\`,
          status: kind === 'form' ? chance.weighted(sent < 2 ? { new: 5, read: 1, done: 0, spam: 0 } : { new: 0, read: 2, done: 6, spam: 1 }) : ('read' as const),
          from: 'name' in values || isKnown ? person.name : SOMEBODY[language],
          personId: isKnown ? person.id : undefined,
          values,
          place: chance.weighted({ page: 5, email: 4, store: 1 }),
          seconds: Math.round(chance.mostlyLow(20, 60 + questions.length * 40)),
          sentAt: demo.at(-sent),
        };
      });
    });`,
    before: `const SOMEBODY = { en: 'Somebody', de: 'Jemand', es: 'Alguien' };`,
    from: ['MADE_UP_FORMS', 'answersTo', 'formAbout'],
    draft: {
      formId: 'demo:1',
      from: 'Ada Field',
      values: { about: 'other', message: 'Is the pier open?' },
      place: 'page',
      seconds: 40,
    },
    tests: `
  it('has as many answers as each form says', async () => {
    const connection = createDemoConnection({ now: fixedClock().now });
    const { items } = await createDemoFormAnswerSource(harbour, connection).list({ pageSize: 200 });

    const first = items.filter(({ formId }) => formId === 'demo:2');
    expect(first).toHaveLength(64);
    expect(first.every(({ values }) => typeof values['recommend'] === 'number')).toBe(true);
  });`,
  },
};
