/** Stores that keep something of their own, instead of lists of an entity. */
import { plain, spec } from './code.mjs';

/** Remembered in this browser, per market. */
const remembering = (
  type,
  key,
  empty,
) => `private readonly storage = inject(BrowserStorage);
  private readonly key = \`${key}:\${inject(MarketStore).configuration().market}\`;
  private readonly kept = signal<${type}>(${empty});`;

/** The server doesn't know it, so it comes in once the page is drawn. */
const readKept = (type) => `constructor() {
    // The server can't know this. Both start empty, so nothing jumps while hydrating.
    afterNextRender(() => {
      const kept = this.storage.get<${type}>(this.key);
      if (kept) this.kept.set(kept);
    });
  }`;

const create = (
  store,
  entity = 'listing',
  extra = '',
) => `function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBrowserStorageFake(),
        provideListingRepositoryFake(),
        ${extra}
      ],
    });
    TestBed.inject(ListingRepositoryFake).setListings(listingMother.list(6));
    return TestBed.inject(${store});
  }`;

export const SPECIAL_STORES = {
  'blocks/ads': () => [
    plain(
      'AdsStore',
      `/** One campaign that is running, and what of it is still for sale. */
export interface Ad {
  readonly campaign: Campaign;
  /** Never empty: an ad for something that is gone is no use to anybody. */
  readonly listings: readonly Listing[];
}

export interface AdRequest {
  readonly placement: CampaignPlacement;
  /** From 1. Two ads on a page have different ones. */
  readonly position: number;
  /** Only campaigns with something that has a video. */
  readonly isFilmed?: boolean;
}

/** More campaigns than this for one place are left out. */
const MOST = 12;

/** Finds the campaigns that are running. */
@Service()
export class AdsStore {
  private readonly campaigns = inject(CampaignRepository);
  private readonly listings = inject(ListingRepository);
  private readonly market = inject(MarketStore);

  /** \`null\` when nobody advertises there. Call it where \`inject()\` works. */
  ad(request: AdRequest): ResourceRef<Ad | null | undefined> {
    const { placement, position, isFilmed = false } = request;
    const { market } = this.market.configuration();
    return resource({
      // One request for both, so the page the server sent has everything in it.
      id: \`ad:\${market}:\${placement}:\${position}:\${isFilmed}\`,
      loader: async () => {
        const ads = await this.running(placement);
        const fitting = ads.filter(({ listings }) => !isFilmed || listings.some(({ videoAddress }) => videoAddress));
        return fitting[position - 1] ?? null;
      },
    });
  }

  private async running(placement: CampaignPlacement): Promise<readonly Ad[]> {
    const { items } = await this.campaigns.list({
      filters: { status: 'running', placement },
      sort: '-startsAt',
      pageSize: MOST,
    });
    const ids = [...new Set(items.flatMap(({ listingIds }) => listingIds))];
    const listings = ids.length ? await this.listings.find(ids) : [];
    const live = listings.filter(({ status }) => status === 'live');
    return items
      .map((campaign) => ({ campaign, listings: live.filter(({ id }) => campaign.listingIds.includes(id)) }))
      .filter((ad) => ad.listings.length);
  }
}
`,
    ),
    spec(
      'AdsStore',
      `describe(AdsStore, () => {
  const [first, second] = campaignMother.list(2, { status: 'running', placement: 'home', startsAt: '2026-03-01T09:00:00Z' });

  it('shows what is running at that place, one after the other', async () => {
    const adAt = createStore([{ ...first, status: 'paused' }, second, { ...first, id: 'demo:9', placement: 'email' }]);

    await expect.poll(() => adAt(1)?.campaign.name).toBe(second.name);
    await expect.poll(() => adAt(2)).toBeNull();
  });

  it('leaves out what is sold, and campaigns with nothing left', async () => {
    const [sold, live] = listingMother.list(2);
    const adAt = createStore(
      [
        { ...first, listingIds: [sold.id] },
        { ...second, listingIds: [sold.id, live.id] },
      ],
      [{ ...sold, status: 'sold' }, { ...live, status: 'live' }],
    );

    await expect.poll(() => adAt(1)?.listings.map(({ id }) => id)).toEqual([live.id]);
    await expect.poll(() => adAt(2)).toBeNull();
  });

  it('finds the first one with a video', async () => {
    const [still, filmed] = listingMother.list(2, { status: 'live', videoAddress: undefined });
    const adAt = createStore(
      [
        { ...first, listingIds: [still.id] },
        { ...second, listingIds: [filmed.id] },
      ],
      [still, { ...filmed, videoAddress: '/demo/tour.mp4' }],
    );

    await expect.poll(() => adAt(1, true)?.campaign.name).toBe(second.name);
  });

  /** @returns what is shown at a position */
  function createStore(campaigns: readonly Campaign[], listings = listingMother.list(5, { status: 'live' })) {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideCampaignRepositoryFake(), provideListingRepositoryFake()],
    });
    TestBed.inject(CampaignRepositoryFake).setCampaigns(campaigns);
    TestBed.inject(ListingRepositoryFake).setListings(listings);
    const store = TestBed.inject(AdsStore);
    const ads = new Map<string, ResourceRef<Ad | null | undefined>>();
    return (position: number, isFilmed = false) => {
      const key = \`\${position} \${isFilmed}\`;
      const ad = ads.get(key) ?? TestBed.runInInjectionContext(() => store.ad({ placement: 'home', position, isFilmed }));
      ads.set(key, ad);
      return ad.value();
    };
  }
});
`,
    ),
  ],
  'purchase/bag': () => [
    plain(
      'bag-line',
      `/** One thing in the bag, as it is remembered. */
export interface BagLine {
  readonly listingId: string;
  readonly quantity: number;
  /** Id of the size, colour or version, for a listing that has some. */
  readonly variant?: string;
}

/** The same, with what it is about. */
export interface BagItem extends BagLine {
  /** Of the line: two sizes of one listing are two lines. */
  readonly id: string;
  /** With the price for that many, and the stock and picture of the version. */
  readonly listing: Listing;
  /** What people call the version, such as \`Moss, M\`. */
  readonly version?: string;
}

export function lineId({ listingId, variant }: Pick<BagLine, 'listingId' | 'variant'>): string {
  return variant ? \`\${listingId}#\${variant}\` : listingId;
}

/** Lines whose listing or version is gone are left out. */
export function bagItems(lines: readonly BagLine[], listings: readonly Listing[]): BagItem[] {
  return lines.flatMap((line) => {
    const listing = listings.find(({ id }) => id === line.listingId);
    if (!listing) return [];
    const item = { ...line, id: lineId(line), listing: atQuantity(listing, line.quantity) };
    const variants = listingVariants(listing);
    if (!variants.length) return [item];
    // Whoever added it without one saw the first that is left.
    const variant = line.variant ? variants.find(({ id }) => id === line.variant) : chosenVariant(listing);
    const version = variant && Object.values(variant.options).join(', ');
    return variant ? [{ ...item, version, listing: asVariant(item.listing, variant) }] : [];
  });
}

/** What everything costs together, in the currency of the first one. */
export function bagTotal(items: readonly BagItem[]): Money | undefined {
  const [first] = items;
  return first && sumMoney(
    items.map(({ listing, quantity }) => ({ ...listing.price, amount: listing.price.amount * quantity })),
    first.listing.price.currency,
  );
}
`,
    ),
    plain(
      'BagStore',
      `interface KeptBag {
  readonly lines: readonly BagLine[];
  /** Ids of what somebody wants to think about. */
  readonly later: readonly string[];
}

const EMPTY: KeptBag = { lines: [], later: [] };

/** What somebody is about to buy. Remembered in this browser until it is paid. */
@Service()
export class BagStore {
  private readonly loader = inject(ListingLoader);
  private readonly notifications = inject(Notifications);
  ${remembering('KeptBag', 'bag', 'EMPTY')}

  readonly lines = computed(() => this.kept().lines);
  readonly later = computed(() => this.kept().later);
  /** How many things, for the number on the button. */
  readonly count = computed(() => this.lines().reduce((sum, { quantity }) => sum + quantity, 0));

  ${readKept('KeptBag')}

  /** The listings behind the lines, at today's prices. Put them together with \`bagItems()\`. */
  listings(): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(() => this.lines().map(({ listingId }) => listingId));
  }

  /** Any other one, such as the one somebody is looking at. */
  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.loader.one(id);
  }

  savedForLater(): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(this.later);
  }

  /** More of the same makes one line with a higher quantity. */
  add(listingId: string, quantity = 1, variant?: string): void {
    const added: BagLine = { listingId, quantity, ...(variant && { variant }) };
    const id = lineId(added);
    const known = this.lines().find((line) => lineId(line) === id);
    this.keep({
      lines: known
        ? this.linesWith(id, known.quantity + quantity)
        : [...this.lines(), added],
      later: this.later().filter((one) => one !== listingId),
    });
    this.notifications.push({
      topic: 'bag.item-added',
      text: 'It is in your bag',
      tone: 'success',
      action: { label: 'Go to checkout', name: 'checkout.start' },
    });
  }

  /** Zero takes it out. The \`id\` is the one of the line, see \`lineId()\`. */
  changeQuantity(id: string, quantity: number): void {
    this.keep({ ...this.kept(), lines: this.linesWith(id, quantity) });
  }

  remove(id: string): void {
    this.changeQuantity(id, 0);
  }

  /**
   * Keeps the listing, also one that was never in the bag. Which version it was
   * is chosen again when it comes back.
   */
  moveToLater(id: string): void {
    const line = this.lines().find((one) => lineId(one) === id);
    this.keep({
      lines: this.linesWith(id, 0),
      later: [...new Set([...this.later(), line?.listingId ?? id])],
    });
  }

  /** After paying. What was put aside stays. */
  empty(): void {
    this.keep({ lines: [], later: this.later() });
  }

  private linesWith(id: string, quantity: number): BagLine[] {
    return this.lines()
      .map((line) => (lineId(line) === id ? { ...line, quantity } : line))
      .filter((line) => line.quantity > 0);
  }

  private keep(bag: KeptBag): void {
    this.kept.set(bag);
    this.storage.set(this.key, bag);
  }
}
`,
    ),
    plain(
      'bag-add',
      `/** Answers \`bag.add\`: puts \`listingId\` in the bag, \`quantity\` times, as that \`variant\`. */
export const bagAdd: ActionHandler = ({ listingId, quantity, variant }) => {
  inject(BagStore).add(listingId, Number(quantity ?? 1), variant);
};
`,
    ),
    spec(
      'BagStore',
      `describe(BagStore, () => {
  it('adds up the same thing in one line', () => {
    const store = createStore();

    store.add('demo:1');
    store.add('demo:2', 2);
    store.add('demo:1', 3);

    expect(store.lines()).toEqual([
      { listingId: 'demo:1', quantity: 4 },
      { listingId: 'demo:2', quantity: 2 },
    ]);
    expect(store.count()).toBe(6);
  });

  it('knows what everything costs at the price of today', async () => {
    const store = createStore();
    TestBed.inject(ListingRepositoryFake).setListings([
      listingMother.build({ id: 'demo:1', price: { amount: 30, currency: 'EUR' } }),
      listingMother.build({ id: 'demo:2', price: { amount: 12, currency: 'EUR' } }),
    ]);
    store.add('demo:1', 2);
    store.add('demo:2');

    const listings = TestBed.runInInjectionContext(() => store.listings());

    await expect.poll(() => bagTotal(bagItems(store.lines(), listings.value() ?? []))).toEqual({ amount: 72, currency: 'EUR' });
  });

  it('keeps two sizes of one listing apart, each at its own price', () => {
    const store = createStore();
    const jacket = listingMother.build({
      id: 'demo:1',
      price: { amount: 30, currency: 'EUR' },
      attributes: { variants: ['Size=M | 4', 'Size=L | 2 | | 35'] },
    });
    store.add('demo:1', 1, 'm');
    store.add('demo:1', 2, 'l');
    store.add('demo:1', 1, 'gone');

    const items = bagItems(store.lines(), [jacket]);
    expect(items.map(({ id, version }) => [id, version])).toEqual([
      ['demo:1#m', 'M'],
      ['demo:1#l', 'L'],
    ]);
    expect(bagTotal(items)).toEqual({ amount: 100, currency: 'EUR' });

    store.remove('demo:1#m');
    expect(store.lines().map(lineId)).toEqual(['demo:1#l', 'demo:1#gone']);
  });

  it('takes something out at zero, and puts something aside', () => {
    const store = createStore();
    store.add('demo:1');
    store.add('demo:2');

    store.changeQuantity('demo:1', 0);
    store.moveToLater('demo:2');
    store.moveToLater('demo:3');

    expect(store.lines()).toEqual([]);
    expect(store.later()).toEqual(['demo:2', 'demo:3']);
  });

  it('finds its bag again on the next visit', async () => {
    const store = createStore();

    TestBed.inject(BrowserStorageFake).set('bag:wheels', { lines: [{ listingId: 'demo:3', quantity: 1 }], later: [] });

    await expect.poll(() => store.count()).toBe(1);
  });

  it('says that something was added', async () => {
    createStore();

    await TestBed.runInInjectionContext(() => bagAdd({ listingId: 'demo:1', quantity: '2' }));

    expect(TestBed.inject(BagStore).count()).toBe(2);
    expect(TestBed.inject(Notifications).open()).toMatchObject([{ topic: 'bag.item-added' }]);
  });

  ${create('BagStore')}
});
`,
    ),
  ],
  'discovery/saved': () => [
    plain(
      'SavedStore',
      `interface Kept {
  readonly listings: readonly string[];
  readonly sellers: readonly string[];
}

/** What somebody wants to find again, with the newest first. */
@Service()
export class SavedStore {
  private readonly listings = inject(ListingLoader);
  private readonly sellers = inject(SellerLoader);
  ${remembering('Kept', 'saved', '{ listings: [], sellers: [] }')}

  readonly listingIds = computed(() => this.kept().listings);
  readonly sellerIds = computed(() => this.kept().sellers);

  ${readKept('Kept')}

  list(): ResourceRef<readonly Listing[] | undefined> {
    return this.listings.many(this.listingIds);
  }

  savedSellers(): ResourceRef<readonly Seller[] | undefined> {
    return this.sellers.many(this.sellerIds);
  }

  isSaved(listingId: string): boolean {
    return this.listingIds().includes(listingId);
  }

  /** Saves it, or lets it go. */
  toggle(listingId: string): void {
    this.keep({ ...this.kept(), listings: toggled(this.listingIds(), listingId) });
  }

  toggleSeller(sellerId: string): void {
    this.keep({ ...this.kept(), sellers: toggled(this.sellerIds(), sellerId) });
  }

  private keep(kept: Kept): void {
    this.kept.set(kept);
    this.storage.set(this.key, kept);
  }
}

const toggled = (ids: readonly string[], id: string) =>
  ids.includes(id) ? ids.filter((one) => one !== id) : [id, ...ids];
`,
    ),
    plain(
      'saved-toggle',
      `/** Answers \`saved.toggle\` for a \`listingId\` or a \`sellerId\`. */
export const savedToggle: ActionHandler = ({ listingId, sellerId }) => {
  const store = inject(SavedStore);
  if (sellerId) store.toggleSeller(sellerId);
  else store.toggle(listingId);
};
`,
    ),
    spec(
      'SavedStore',
      `describe(SavedStore, () => {
  it('saves with the newest first, and lets go again', () => {
    const store = createStore();

    store.toggle('demo:1');
    store.toggle('demo:2');
    store.toggle('demo:3');
    store.toggle('demo:2');

    expect(store.listingIds()).toEqual(['demo:3', 'demo:1']);
    expect(store.isSaved('demo:2')).toBe(false);
  });

  it('loads what was saved', async () => {
    const store = createStore();
    store.toggle('demo:4');

    const listings = TestBed.runInInjectionContext(() => store.list());

    await expect.poll(() => listings.value()?.map(({ id }) => id)).toEqual(['demo:4']);
  });

  it('remembers it for the next visit', () => {
    const store = createStore();

    store.toggle('demo:5');

    expect(TestBed.inject(BrowserStorageFake).get('saved:wheels')).toEqual({ listings: ['demo:5'], sellers: [] });
  });

  it('keeps sellers apart from listings', async () => {
    const store = createStore();

    await TestBed.runInInjectionContext(() => savedToggle({ sellerId: 'demo:1' }));

    expect(store.sellerIds()).toEqual(['demo:1']);
    expect(store.listingIds()).toEqual([]);
  });

  ${create('SavedStore', 'listing', 'provideSellerRepositoryFake(),')}
});
`,
    ),
  ],
  'discovery/compare': () => [
    plain(
      'CompareStore',
      `/** More than this don't fit beside each other. */
export const MOST_TO_COMPARE = 4;

/** The listings somebody puts side by side. */
@Service()
export class CompareStore {
  private readonly loader = inject(ListingLoader);
  ${remembering('readonly string[]', 'compare', '[]')}

  readonly ids = this.kept.asReadonly();
  readonly isFull = computed(() => this.ids().length >= MOST_TO_COMPARE);

  ${readKept('readonly string[]')}

  list(): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(this.ids);
  }

  /** When there is no room, the one that was there longest makes way. */
  add(listingId: string): void {
    if (this.ids().includes(listingId)) return;
    this.keep([...this.ids(), listingId].slice(-MOST_TO_COMPARE));
  }

  remove(listingId: string): void {
    this.keep(this.ids().filter((id) => id !== listingId));
  }

  clear(): void {
    this.keep([]);
  }

  private keep(ids: readonly string[]): void {
    this.kept.set(ids);
    this.storage.set(this.key, ids);
  }
}
`,
    ),
    plain(
      'compare-add',
      `/** Answers \`compare.add\` for a \`listingId\`. */
export const compareAdd: ActionHandler = ({ listingId }) => {
  inject(CompareStore).add(listingId);
};
`,
    ),
    spec(
      'CompareStore',
      `describe(CompareStore, () => {
  it('makes room for a fifth by letting the first go', () => {
    const store = createStore();

    for (const id of ['demo:1', 'demo:2', 'demo:3', 'demo:4', 'demo:5']) store.add(id);

    expect(store.ids()).toEqual(['demo:2', 'demo:3', 'demo:4', 'demo:5']);
    expect(store.isFull()).toBe(true);
  });

  it('never has the same one twice', async () => {
    const store = createStore();
    store.add('demo:1');

    await TestBed.runInInjectionContext(() => compareAdd({ listingId: 'demo:1' }));

    expect(store.ids()).toEqual(['demo:1']);
  });

  it('loads them in the order they came', async () => {
    const store = createStore();
    store.add('demo:3');
    store.add('demo:1');

    const listings = TestBed.runInInjectionContext(() => store.list());

    await expect.poll(() => listings.value()?.map(({ id }) => id)).toEqual(['demo:3', 'demo:1']);
  });

  it('forgets them all at once', () => {
    const store = createStore();
    store.add('demo:1');

    store.clear();

    expect(store.ids()).toEqual([]);
    expect(TestBed.inject(BrowserStorageFake).get('compare:wheels')).toEqual([]);
  });

  ${create('CompareStore')}
});
`,
    ),
  ],
  'search/voice-search': () => [
    plain(
      'VoiceSearchStore',
      `/** The part of the browser's speech recognition we use. */
interface Recognition {
  lang: string;
  onresult: ((event: { readonly results: ArrayLike<ArrayLike<{ readonly transcript: string }>> }) => void) | null;
  onerror: ((event: { readonly error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}
type RecognitionType = new () => Recognition;

/** Listens to somebody who would rather talk than type. */
@Service()
export class VoiceSearchStore {
  private readonly window = inject(DOCUMENT).defaultView as
    | (Window & { SpeechRecognition?: RecognitionType; webkitSpeechRecognition?: RecognitionType })
    | null;
  private readonly market = inject(MarketStore);
  private readonly listening = signal(false);
  private current: Recognition | undefined;

  readonly isListening = this.listening.asReadonly();

  /** Not every browser can. Hide the button when this says no. */
  isSupported(): boolean {
    return this.recognitionType() !== undefined;
  }

  /** What was said, or nothing when nobody spoke. Rejects when the microphone is off. */
  listen(): Promise<string> {
    const Type = this.recognitionType();
    if (!Type) return Promise.reject(new Error('This browser cannot listen'));
    this.stop();
    const recognition = new Type();
    recognition.lang = this.market.configuration().language;
    this.current = recognition;
    this.listening.set(true);
    return new Promise((resolve, reject) => {
      recognition.onresult = ({ results }) => resolve(results[0][0].transcript.trim());
      recognition.onerror = ({ error }) => (error === 'no-speech' ? resolve('') : reject(new Error(error)));
      recognition.onend = () => {
        this.listening.set(false);
        resolve('');
      };
      recognition.start();
    });
  }

  stop(): void {
    this.current?.abort();
    this.listening.set(false);
  }

  private recognitionType(): RecognitionType | undefined {
    return this.window?.SpeechRecognition ?? this.window?.webkitSpeechRecognition;
  }
}
`,
    ),
    spec(
      'VoiceSearchStore',
      `describe(VoiceSearchStore, () => {
  it('says so when the browser cannot listen', async () => {
    const store = createStore();

    expect(store.isSupported()).toBe(false);
    await expect(store.listen()).rejects.toThrow('This browser cannot listen');
  });

  it('writes down what somebody says, in the language of the market', async () => {
    vi.stubGlobal('SpeechRecognition', RecognitionFake);
    const store = createStore();

    const said = store.listen();
    expect(store.isListening()).toBe(true);
    RecognitionFake.last?.say(' red bicycle ');

    await expect(said).resolves.toBe('red bicycle');
    expect(RecognitionFake.last?.lang).toBe('en');
    expect(store.isListening()).toBe(false);
  });

  it('does not mind silence', async () => {
    vi.stubGlobal('SpeechRecognition', RecognitionFake);
    const store = createStore();

    const said = store.listen();
    RecognitionFake.last?.fail('no-speech');

    await expect(said).resolves.toBe('');
  });

  it('says when the microphone is off', async () => {
    vi.stubGlobal('SpeechRecognition', RecognitionFake);
    const store = createStore();

    const said = store.listen();
    RecognitionFake.last?.fail('not-allowed');

    await expect(said).rejects.toThrow('not-allowed');
  });

  function createStore() {
    onTestFinished(() => void vi.unstubAllGlobals());
    TestBed.configureTestingModule({ providers: [provideMarket({ language: 'en' })] });
    return TestBed.inject(VoiceSearchStore);
  }
});

class RecognitionFake {
  static last: RecognitionFake | undefined;
  lang = '';
  onresult: ((event: { results: { transcript: string }[][] }) => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;

  constructor() {
    RecognitionFake.last = this;
  }

  start(): void {
    this.lang ||= 'unknown';
  }

  abort(): void {
    this.onend?.();
  }

  say(transcript: string): void {
    this.onresult?.({ results: [[{ transcript }]] });
    this.onend?.();
  }

  fail(error: string): void {
    this.onerror?.({ error });
    this.onend?.();
  }
}
`,
    ),
  ],
  'purchase/taxes': () => [
    plain(
      'TaxesStore',
      `/** What a country takes, in percent. Made up, like everything in this demo. */
const RATES: Readonly<Record<string, number>> = { AT: 20, DE: 19, FR: 20, NL: 21, CH: 8.1, NO: 25 };
const STANDARD_RATE = 20;
/** Between these, nothing is due at the border. */
const ONE_MARKET = ['AT', 'DE', 'FR', 'NL'];
const DUTY_PERCENT = 4;
/** Below this, the border doesn't ask. */
const DUTY_FREE_UNTIL = 150;

export interface TaxEstimate {
  readonly percent: number;
  readonly tax: Money;
  readonly duties: Money;
  readonly total: Money;
}

/** What the state gets when something is bought. */
@Service()
export class TaxesStore {
  readonly countries = Object.keys(RATES);

  /** @param price without tax */
  estimate(price: Money, from: string, to: string): TaxEstimate {
    const percent = RATES[to] ?? STANDARD_RATE;
    const isAbroad = from !== to && !(ONE_MARKET.includes(from) && ONE_MARKET.includes(to));
    const isDutiable = isAbroad && price.amount > DUTY_FREE_UNTIL;
    const duties = part(price, isDutiable ? DUTY_PERCENT : 0);
    const tax = part({ ...price, amount: price.amount + duties.amount }, percent);
    return {
      percent,
      tax,
      duties,
      total: sumMoney([price, duties, tax], price.currency),
    };
  }
}

const part = (price: Money, percent: number): Money => ({
  ...price,
  amount: Math.round(price.amount * percent) / 100,
});
`,
    ),
    spec(
      'TaxesStore',
      `describe(TaxesStore, () => {
  it('takes the rate of the country it goes to', () => {
    expect(createStore().estimate(euros(100), 'DE', 'NL')).toMatchObject({
      percent: 21,
      tax: euros(21),
      duties: euros(0),
      total: euros(121),
    });
  });

  it('adds duties for something dear from outside, and taxes them too', () => {
    expect(createStore().estimate(euros(1000), 'NO', 'DE')).toMatchObject({
      duties: euros(40),
      tax: euros(197.6),
      total: euros(1237.6),
    });
  });

  it('lets small things through the border', () => {
    expect(createStore().estimate(euros(150), 'CH', 'DE').duties).toEqual(euros(0));
  });

  it('has an answer for countries it does not know', () => {
    expect(createStore().estimate(euros(10), 'XX', 'XX').percent).toBe(20);
  });

  function createStore() {
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    return TestBed.inject(TaxesStore);
  }
});

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });
`,
    ),
  ],
};

/** What a domain keeps besides its lists. */
export const MORE_STORES = {
  'discovery/recommendations': () => [
    plain(
      'SeenListings',
      `/** Enough to find something again, and few enough to load at once. */
const MOST = 24;

/** What somebody looked at lately. It stays in this browser, nobody else learns about it. */
@Service()
export class SeenListings {
  private readonly loader = inject(ListingLoader);
  ${remembering('readonly string[]', 'seen', '[]')}

  /** The last one first. */
  readonly ids = this.kept.asReadonly();

  ${readKept('readonly string[]')}

  list(): ResourceRef<readonly Listing[] | undefined> {
    return this.loader.many(this.ids);
  }

  /** Call it in the browser, once somebody has a page open. */
  remember(listingId: string): void {
    const before = this.storage.get<readonly string[]>(this.key) ?? this.ids();
    const ids = [listingId, ...before.filter((id) => id !== listingId)].slice(0, MOST);
    this.kept.set(ids);
    this.storage.set(this.key, ids);
  }

  clear(): void {
    this.kept.set([]);
    this.storage.set(this.key, []);
  }
}
`,
    ),
    spec(
      'SeenListings',
      `describe(SeenListings, () => {
  it('puts what somebody opens again in front', () => {
    const seen = createStore();

    seen.remember('demo:1');
    seen.remember('demo:2');
    seen.remember('demo:1');

    expect(seen.ids()).toEqual(['demo:1', 'demo:2']);
  });

  it('adds to what was there from the last visit', () => {
    const seen = createStore();
    TestBed.inject(BrowserStorageFake).set('seen:wheels', ['demo:4']);

    seen.remember('demo:2');

    expect(TestBed.inject(BrowserStorageFake).get('seen:wheels')).toEqual(['demo:2', 'demo:4']);
  });

  it('loads them, the last one first', async () => {
    const seen = createStore();
    seen.remember('demo:3');
    seen.remember('demo:1');

    const listings = TestBed.runInInjectionContext(() => seen.list());

    await expect.poll(() => listings.value()?.map(({ id }) => id)).toEqual(['demo:1', 'demo:3']);
  });

  it('forgets everything when asked to', () => {
    const seen = createStore();
    seen.remember('demo:1');

    seen.clear();

    expect(seen.ids()).toEqual([]);
  });

  ${create('SeenListings')}
});
`,
    ),
  ],
  'search/query': () => [
    plain(
      'RecentSearches',
      `/** As many as fit below a search field. */
const MOST = 8;

/** What somebody looked for lately. It stays in this browser, nobody else learns about it. */
@Service()
export class RecentSearches {
  ${remembering('readonly string[]', 'searches', '[]')}

  /** The last one first. */
  readonly texts = this.kept.asReadonly();

  ${readKept('readonly string[]')}

  /** The same words again only move to the front. */
  remember(text: string): void {
    const words = text.trim();
    if (!words) return;
    const before = this.storage.get<readonly string[]>(this.key) ?? this.texts();
    const others = before.filter((one) => one.toLowerCase() !== words.toLowerCase());
    this.keep([words, ...others].slice(0, MOST));
  }

  forget(text: string): void {
    this.keep(this.texts().filter((one) => one !== text));
  }

  clear(): void {
    this.keep([]);
  }

  private keep(texts: readonly string[]): void {
    this.kept.set(texts);
    this.storage.set(this.key, texts);
  }
}
`,
    ),
    spec(
      'RecentSearches',
      `describe(RecentSearches, () => {
  it('has the last search first, and none twice', () => {
    const searches = createStore();

    searches.remember('road bike');
    searches.remember('oak table');
    searches.remember(' Road bike ');

    expect(searches.texts()).toEqual(['Road bike', 'oak table']);
  });

  it('ignores a search for nothing', () => {
    const searches = createStore();

    searches.remember('  ');

    expect(searches.texts()).toEqual([]);
  });

  it('forgets one, or all of them', () => {
    const searches = createStore();
    searches.remember('lamp');
    searches.remember('chair');

    searches.forget('lamp');
    expect(searches.texts()).toEqual(['chair']);

    searches.clear();
    expect(TestBed.inject(BrowserStorageFake).get('searches:wheels')).toEqual([]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideBrowserStorageFake()],
    });
    return TestBed.inject(RecentSearches);
  }
});
`,
    ),
    plain(
      'suggestions',
      `/**
 * What others look for that starts with a text, from the search engine. Loads
 * nothing while the text is empty. Call it where \`inject()\` works.
 */
export function suggestionsFor(text: () => string): ResourceRef<readonly string[] | undefined> {
  const api = inject(ApiClient);
  const { market } = inject(MarketStore).configuration();
  return resource({
    params: () => text().trim() || undefined,
    loader: ({ params }) =>
      api.get<readonly string[]>(\`markets/\${market}/suggestions\`, { text: params }),
  });
}
`,
    ),
    spec(
      'suggestions',
      `describe(suggestionsFor, () => {
  it('asks for what starts with the text, and not for nothing', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideApiClientFake()],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/suggestions', ['Road bikes', 'Road helmets']);
    const text = signal('');

    const suggestions = TestBed.runInInjectionContext(() => suggestionsFor(text));
    text.set(' road ');

    await expect.poll(() => suggestions.value()).toEqual(['Road bikes', 'Road helmets']);
    expect(api.reads).toMatchObject([{ params: { text: 'road' } }]);
  });
});
`,
    ),
  ],
};

/** Whether something of a domain, or of the ones it uses, stays in the browser. */
export const usesBrowserStorage = ({ path, areaName, uses }) =>
  [path, ...uses.map((used) => `${areaName}/${used}`)].some((one) =>
    [SPECIAL_STORES, MORE_STORES].some((stores) =>
      stores[one]?.().some(({ code = '' }) => /\bBrowserStorage\b/.test(code)),
    ),
  );
