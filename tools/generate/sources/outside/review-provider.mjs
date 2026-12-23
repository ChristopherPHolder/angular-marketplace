/** Collects what buyers say, for shops that already do that somewhere else. */
export default {
  name: 'review-provider',
  what: 'the review provider',
  about:
    'Collects reviews and questions, and checks who really bought something.',
  style: { names: 'snake', date: 'iso', picture: 'address' },
  dialect: {
    about:
      'Gives points out of ten where we give up to five stars, and says with every page how\n * many there are.',
    address: 'https://reviews.invalid/api',
    headers: 'Authorization: `Token ${this.reach.key}`',
    sentHeaders: "{ authorization: 'Token secret' }",
    pageSize: 50,
    all: `const found: RECORD[] = [];
    let page = 0;
    let pages = 1;
    while (page < pages) {
      const response = await this.send('GET', \`\${this.path(resource)}?page=\${++page}\`);
      const answer = (await response.json()) as { results: readonly RECORD[]; pages: number };
      found.push(...answer.results);
      pages = answer.pages;
    }
    return found;`,
    change: 'PATCH',
    waitFor: "Number(response.headers.get('Retry-After') ?? 5) * 1000",
    busyHeaders: "{ 'Retry-After': '5' }",
    waited: '5000',
    problemType: '{ message?: string }',
    problem: 'answer.message',
    allowed: "request.headers.get('Authorization') === `Token ${DEMO_KEY}`",
    refusal: '{ message }',
    page: `const page = Number(url.searchParams.get('page') ?? 1);
  return Response.json({
    results: rows.slice((page - 1) * PAGE, page * PAGE),
    page,
    pages: Math.ceil(rows.length / PAGE),
  });`,
    helpers: 'const PAGE = 50;',
    emptyPage: 'Response.json({ results: [], page: 1, pages: 0 })',
  },
  resources: [
    {
      entity: 'review',
      path: 'reviews',
      record: 'ProviderReview',
      prefix: 'rev',
      about: 'What a buyer thought of it.',
      big: true,
      cannot: ['remove'],
      note: 'What was said can be hidden, but not taken back.',
      renames: {
        rating: 'score',
        title: 'headline',
        text: 'body',
        authorId: 'reviewer_ref',
        authorName: 'reviewer_name',
        listingId: 'product_ref',
        listingName: 'product_name',
        sellerId: 'merchant_ref',
        sellerName: 'merchant_name',
        pictures: 'photos',
        verified: 'verified_purchase',
        helpful: 'helpful_votes',
        answer: 'merchant_reply',
        writtenAt: 'submitted_at',
      },
      values: {
        status: {
          pending: 'in_moderation',
          published: 'public',
          rejected: 'refused',
          hidden: 'unlisted',
        },
      },
      as: { rating: 'outOfTen' },
      over: '140',
      idOf: '`rev${index + 1}`',
      weights: {
        status: { published: 12, pending: 2, hidden: 1, rejected: 1 },
      },
      before:
        'const { listing, stars } = { listing: chance.pick(world.listings), stars: 5 - Math.floor(chance.mostlyLow(0, 5)) };\n    const [title, text] = chance.pick(SAID[stars < 3 ? 0 : stars < 5 ? 1 : 2]);',
      constants: `/** Few stars and kind words would look made up. */
const SAID: readonly (readonly (readonly [title: string, text: string])[])[] = [
  [['Not what I expected', 'The pictures were nicer than the real thing.'], ['Took too long', 'Three weeks, and nobody answered.']],
  [['Good, with one catch', 'A small scratch nobody mentioned, but we found a fair solution.'], ['Does what it should', 'Nothing special, and nothing wrong with it.']],
  [['Exactly as described', 'Quick answers, careful packing and no surprises.'], ['Better than expected', 'I would buy here again without thinking twice.']],
];`,
      seed: {
        rating: 'stars',
        title: 'title',
        text: 'text',
        listingId: 'listing.id',
        sellerId: 'listing.sellerId',
        answer: "chance.happens(0.3) ? 'Thank you for telling us.' : undefined",
      },
    },
    {
      entity: 'question',
      path: 'questions',
      record: 'ProductQuestion',
      prefix: 'que',
      about: 'What somebody wants to know before they buy.',
      renames: {
        text: 'body',
        askedById: 'asker_ref',
        askedByName: 'asker_name',
        listingId: 'product_ref',
        listingName: 'product_name',
        answeredById: 'answerer_ref',
        answeredByName: 'answerer_name',
        helpful: 'helpful_votes',
      },
      values: { status: { open: 'unanswered', hidden: 'unlisted' } },
      over: '70',
      idOf: '`que${index + 1}`',
      before:
        'const isAnswered = chance.happens(0.7);\n    const listing = chance.pick(world.listings);\n    const seller = world.sellers.find(({ id }) => id === listing.sellerId);',
      seed: {
        status: "isAnswered ? 'answered' : 'unanswered'",
        listingId: 'listing.id',
        answer:
          "isAnswered ? 'Yes. Send us a message if anything else is unclear.' : undefined",
        answeredById: 'isAnswered ? seller?.userId : undefined',
        answeredAt: 'isAnswered ? at(-chance.between(0, 5)) : undefined',
        askedAt: 'at(-chance.between(6, 120))',
      },
    },
  ],
};
