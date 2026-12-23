/** Another marketplace whose listings are shown here as well. */
export default {
  name: 'partner-marketplace',
  what: 'the partner marketplace',
  about:
    'Another marketplace that shares its listings, sellers and offers with ours.',
  ownWorld: true,
  style: {
    names: 'camel',
    words: 'camel',
    money: 'decimal',
    date: 'millis',
    picture: 'address',
    attributes: 'json',
    coordinates: 'point',
  },
  dialect: {
    about:
      'Our key only buys a token, and a token is good for an hour. When one runs out in the\n * middle of something, a new one is fetched and nobody notices.',
    address: 'https://partner.invalid/v2',
    fields: 'private token?: Promise<string>;\n',
    beforeAsk: 'const token = await this.signIn();',
    headers: 'Authorization: `Bearer ${token}`',
    testAnswer:
      "if (new URL(String(input)).pathname.endsWith('/token')) return Response.json({ accessToken: 'token-1' });",
    sentHeaders: "{ authorization: 'Bearer token-1' }",
    retry: `if (response.status === 401 && attempt < ATTEMPTS) {
        this.token = undefined;
        continue;
      }`,
    members: `/** Several requests at once share one token. */
  private signIn(): Promise<string> {
    this.token ??= this.requestToken().catch((error: unknown) => {
      this.token = undefined;
      throw error;
    });
    return this.token;
  }

  private async requestToken(): Promise<string> {
    const response = await this.reachOut('/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientId: this.market, clientSecret: this.reach.key }),
    });
    if (!response.ok) throw new ApiError(502, 'The partner marketplace doesn’t know our key');
    const { accessToken } = (await response.json()) as { accessToken: string };
    return accessToken;
  }`,
    pageSize: 60,
    all: `const found: RECORD[] = [];
    let total = Infinity;
    while (found.length < total) {
      const response = await this.send('GET', \`\${this.path(resource)}?limit=60&offset=\${found.length}\`);
      const answer = (await response.json()) as { results: readonly RECORD[]; total: number };
      found.push(...answer.results);
      // An empty page is the end, whatever the total says.
      total = answer.results.length ? answer.total : 0;
    }
    return found;`,
    waitFor: "Number(response.headers.get('Retry-After') ?? 1) * 1000",
    busyHeaders: "{ 'Retry-After': '1' }",
    waited: '1000',
    problemType: '{ error?: string; errorDescription?: string }',
    problem: 'answer.errorDescription',
    helpers: 'const HOUR = 3_600_000;',
    standInFields:
      '/** Until when each of them is good. */\n  private readonly tokens = new Map<string, number>();',
    beforeSignIn: `if (market === 'token') {
      const { clientSecret } = (await request.json()) as { clientSecret: string };
      if (clientSecret !== DEMO_KEY) return refuse(401, 'This secret is not known');
      const accessToken = \`token-\${this.tokens.size + 1}\`;
      this.tokens.set(accessToken, this.now().getTime() + HOUR);
      return Response.json({ accessToken });
    }
    const token = request.headers.get('Authorization')?.replace('Bearer ', '') ?? '';`,
    allowed: '(this.tokens.get(token) ?? 0) > this.now().getTime()',
    refusal: "{ error: 'refused', errorDescription: message }",
    page: `const start = Number(url.searchParams.get('offset') ?? 0);
  const size = Number(url.searchParams.get('limit') ?? 60);
  return Response.json({ results: rows.slice(start, start + size), total: rows.length });`,
    emptyPage: 'Response.json({ results: [], total: 0 })',
  },
  tests: `
  it('fetches a new token when the old one ran out', async () => {
    let time = now().getTime();
    const account = createPartnerMarketplaceConnection({ now: () => new Date(time) }).account(harbour);
    const before = await account.all('shops');

    time += 2 * 3_600_000;

    expect(await account.all('shops')).toEqual(before);
  });
`,
  resources: [
    {
      entity: 'listing',
      path: 'ads',
      record: 'PartnerAd',
      prefix: 'a',
      about: 'Something for sale on their side.',
      big: true,
      cannot: ['create', 'change', 'remove'],
      note: 'Only its own sellers can change something there.',
      renames: {
        type: 'productType',
        title: 'headline',
        description: 'text',
        price: 'askingPrice',
        previousPrice: 'oldPrice',
        per: 'priceUnit',
        saleMode: 'sellingMode',
        sellerId: 'shopId',
        sellerName: 'shopName',
        categoryId: 'departmentId',
        categoryName: 'departmentName',
        attributes: 'details',
        pictures: 'photos',
        videoAddress: 'videoUrl',
        location: 'place',
        quantity: 'available',
        rating: 'stars',
        reviews: 'starCount',
        views: 'visits',
        favorites: 'watchers',
        bids: 'bidCount',
        endsAt: 'closesAt',
        sponsored: 'promoted',
        publishedAt: 'onlineSince',
        'location.city': 'town',
        'location.country': 'countryCode',
        'location.coordinates': 'position',
      },
      values: {
        status: {
          live: 'online',
          review: 'checking',
          paused: 'offline',
          expired: 'over',
          rejected: 'refused',
        },
      },
      over: 'world.listings',
      item: 'listing',
      idOf: '`a${index + 1}`',
      seed: {
        status: 'STATUS[listing.status]',
        type: 'listing.type',
        title: 'listing.title',
        description: 'listing.description',
        price: 'listing.price',
        previousPrice: 'undefined',
        per: 'listing.per',
        saleMode:
          'listing.saleMode.replace(/-(.)/g, (_, letter: string) => letter.toUpperCase())',
        sellerId: 'listing.sellerId',
        categoryId: 'listing.categoryId',
        attributes: 'listing.attributes',
        pictures: 'listing.pictures',
        videoAddress: 'undefined',
        location:
          '{ city: listing.city.name, country: listing.city.country, coordinates: listing.city.coordinates }',
        quantity: '1',
        endsAt:
          "listing.saleMode === 'auction' ? at(chance.between(1, 9)) : undefined",
        publishedAt: 'listing.publishedAt',
        sponsored: 'false',
        bids: "listing.saleMode === 'auction' ? chance.between(0, 18) : 0",
      },
      constants: `const STATUS = { draft: 'draft', review: 'checking', live: 'online', reserved: 'reserved', paused: 'offline', sold: 'sold', expired: 'over', rejected: 'refused' };`,
    },
    {
      entity: 'seller',
      path: 'shops',
      record: 'PartnerShop',
      prefix: 's',
      about: 'Somebody who sells on their side.',
      cannot: ['create', 'change', 'remove'],
      renames: {
        userId: 'ownerRef',
        userName: 'ownerName',
        kind: 'shopType',
        logo: 'logoUrl',
        cover: 'coverUrl',
        about: 'story',
        specialties: 'strengths',
        addressId: 'addressRef',
        addressName: 'addressText',
        city: 'town',
        rating: 'stars',
        reviews: 'starCount',
        sales: 'soldCount',
        answersWithin: 'replyHours',
        verified: 'checked',
        joinedAt: 'since',
      },
      values: {
        status: { active: 'open', away: 'onHoliday', pending: 'new' },
        kind: { professional: 'business' },
      },
      over: 'world.sellers',
      item: 'seller',
      idOf: '`s${index + 1}`',
      weights: { status: { active: 12, away: 1 } },
      seed: {
        name: 'seller.name',
        userId: 'seller.userId',
        kind: "seller.kind === 'private' ? 'private' : 'business'",
        addressId: 'seller.addressId',
        city: 'seller.city.name',
        logo: 'undefined',
        cover: 'undefined',
      },
    },
    {
      entity: 'category',
      path: 'departments',
      record: 'Department',
      prefix: 'd',
      about: 'Where something belongs on their side.',
      cannot: ['create', 'change', 'remove'],
      renames: {
        path: 'slug',
        parentId: 'parentId',
        types: 'productTypes',
        position: 'rank',
        listings: 'adCount',
        picture: 'imageUrl',
        featured: 'onFrontPage',
        description: 'text',
      },
      unknown: { marketId: "'demo:1'", marketName: "''" },
      over: 'world.categories',
      item: 'category',
      idOf: '`d${index + 1}`',
      weights: { status: { visible: 1 } },
      seed: {
        name: 'category.name',
        path: 'category.path',
        parentId: 'category.parentId',
        types: '[category.type]',
        position: 'index + 1',
        listings:
          'world.listings.filter(({ categoryId }) => categoryId === category.id).length',
        featured: 'index < 4',
        description: 'undefined',
        picture: 'undefined',
      },
    },
    {
      entity: 'offer',
      path: 'bids',
      record: 'PartnerBid',
      prefix: 'b',
      about: 'What somebody would pay.',
      cannot: ['remove'],
      renames: {
        listingId: 'adId',
        listingName: 'adHeadline',
        buyerId: 'bidderRef',
        buyerName: 'bidderName',
        sellerId: 'shopId',
        sellerName: 'shopName',
        amount: 'price',
        askingPrice: 'askingPrice',
        counterAmount: 'counterPrice',
        message: 'note',
        madeAt: 'placedAt',
        expiresAt: 'openUntil',
      },
      values: {
        status: {
          countered: 'counterOffer',
          declined: 'turnedDown',
          withdrawn: 'takenBack',
        },
      },
      over: '50',
      idOf: '`b${index + 1}`',
      weights: { status: { open: 4, countered: 2, accepted: 2, declined: 2 } },
      before:
        'const listing = chance.pick(world.listings);\n    const share = chance.between(70, 95) / 100;',
      seed: {
        listingId: 'listing.id',
        sellerId: 'listing.sellerId',
        amount: 'money(listing.price.amount * share)',
        askingPrice: 'listing.price',
        counterAmount: 'undefined',
      },
      freshBefore:
        'const ad = world.listings.find(({ id: one }) => one === `demo:${numberIn(input.adId)}`);',
      fresh: { askingPrice: 'ad?.price ?? money(0)' },
    },
    {
      entity: 'conversation',
      path: 'chats',
      record: 'PartnerChat',
      prefix: 'c',
      about: 'What a buyer and a shop wrote.',
      cannot: ['remove'],
      renames: {
        startedById: 'buyerRef',
        startedByName: 'buyerName',
        withId: 'ownerRef',
        withName: 'ownerName',
        listingId: 'adId',
        listingName: 'adHeadline',
        kind: 'chatType',
        messages: 'lines',
        unread: 'unreadCount',
        lastMessageAt: 'lastLineAt',
        'messages.authorId': 'fromRef',
        'messages.authorName': 'fromName',
        'messages.text': 'body',
        'messages.sentAt': 'at',
      },
      values: { status: { archived: 'closed' } },
      over: 'world.conversations',
      item: 'conversation',
      idOf: '`c${index + 1}`',
      weights: { kind: { private: 1 }, status: { open: 6, archived: 1 } },
      before: `const listing = chance.pick(world.listings);
    const owner = world.sellers.find(({ id }) => id === listing.sellerId)?.userId ?? 'demo:2';
    const asking = world.somebody(chance).id;
    const days = chance.between(1, 20);`,
      seed: {
        subject: 'conversation.name',
        startedById: 'asking',
        withId: 'owner',
        listingId: 'listing.id',
        lastMessageAt: 'at(1 - days)',
        messages:
          "['Hello! Is it still available?', 'Yes, it is. Would you like to see it?'].map((text, step) => ({ id: String(step + 1), authorId: step ? owner : asking, authorName: world.nameOf('user', step ? owner : asking) ?? '', text, sentAt: at(step - days) }))",
      },
      fresh: { lastMessageAt: 'at(0)' },
    },
  ],
};
