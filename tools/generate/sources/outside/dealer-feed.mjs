/** A file every night with what a dealer has in stock. */
const NAMES = {
  listing: {
    type: 'KIND',
    title: 'NAME',
    description: 'TEXT',
    price: 'PRICE',
    previousPrice: 'LIST_PRICE',
    per: 'PRICE_UNIT',
    saleMode: 'SALE_TYPE',
    sellerId: 'DEALER_NO',
    sellerName: 'DEALER_NAME',
    categoryId: 'GROUP_NO',
    categoryName: 'GROUP_NAME',
    attributes: 'FEATURES',
    pictures: 'PHOTOS',
    videoAddress: 'VIDEO',
    quantity: 'IN_STOCK',
    rating: 'STARS',
    reviews: 'STAR_COUNT',
    bids: 'BIDS',
    endsAt: 'OFFER_UNTIL',
    sponsored: 'TOP_OFFER',
    publishedAt: 'LISTED_ON',
  },
  seller: {
    name: 'DEALER_NAME',
    userId: 'CONTACT_NO',
    userName: 'CONTACT_NAME',
    kind: 'DEALER_TYPE',
    about: 'TEXT',
    specialties: 'SERVICES',
    addressId: 'ADDRESS_NO',
    addressName: 'ADDRESS_TEXT',
    rating: 'STARS',
    reviews: 'STAR_COUNT',
    sales: 'SOLD',
    answersWithin: 'REPLY_HOURS',
    verified: 'CHECKED',
    joinedAt: 'DEALER_SINCE',
  },
};

export default {
  name: 'dealer-feed',
  what: 'the dealer feed',
  about:
    'The stock of dealers, as the file their own system writes every night.',
  ownWorld: true,
  style: {
    names: 'upper',
    words: 'upper',
    money: 'comma',
    date: 'dotted',
    flag: 'yesNo',
    picture: 'address',
    pictures: 'piped',
    attributes: 'json',
    coordinates: 'latLng',
    number: 'digits',
    list: 'piped',
    object: 'json',
  },
  dialect: {
    about:
      'A table with semicolons, one file for each kind of thing. It changes once a night, so we\n * ask whether ours is still the newest and only read it again when it isn’t.',
    address: 'https://feed.invalid/export',
    imports: "import { parseTable } from './table';",
    fields: 'private readonly files = new Map<string, NightlyFile>();\n',
    top: `
interface NightlyFile {
  /** Changes with the file. */
  readonly tag: string;
  readonly rows: readonly unknown[];
}`,
    headers:
      "Authorization: `Basic ${btoa(`${this.market}:${this.reach.key}`)}`, ...(file && { 'If-None-Match': file.tag })",
    beforeAsk: 'const file = this.files.get(path);',
    checkOk: 'response.ok || response.status === 304',
    contentType: '',
    sentHeaders: "{ authorization: `Basic ${btoa('harbour:secret')}` }",
    path: '`/${this.market}/${resource}.csv`',
    all: `const path = this.path(resource);
    const response = await this.send('GET', path);
    const known = this.files.get(path);
    if (known && response.status === 304) return known.rows as readonly RECORD[];
    const rows = parseTable(await response.text());
    this.files.set(path, { tag: response.headers.get('ETag') ?? '', rows });
    return rows as unknown as readonly RECORD[];`,
    one: 'return (await this.all(resource)).find((row) => row.id === id);',
    waitFor: "Number(response.headers.get('Retry-After') ?? 30) * 1000",
    busyHeaders: "{ 'Retry-After': '30' }",
    waited: '30000',
    problemType: '{ message?: string }',
    problem: 'answer.message',
    standInImports: "import { writeTable } from './table';",
    allowed:
      "request.headers.get('Authorization') === `Basic ${btoa(`${market}:${DEMO_KEY}`)}`",
    refusal: '{ message }',
    answer: `const table = resource.replace(/\\.csv$/, '');
    const kind = KINDS[table];
    if (!shelf || !kind) return refuse(404, 'There is no such file');
    if (request.method !== 'GET') return refuse(405, 'This can only be read');
    // The file of this night.
    const tag = \`"\${table}-\${this.now().toISOString().slice(0, 10)}"\`;
    if (request.headers.get('If-None-Match') === tag) return new Response(null, { status: 304 });
    const rows = [...this.rowsOf(shelf, table, kind).values()];
    return new Response(writeTable(rows as unknown as readonly Record<string, string | null>[]), {
      headers: { ETag: tag, 'Content-Type': 'text/csv; charset=utf-8' },
    });`,
    emptyPage: "new Response('id;NAME')",
  },
  tests: `
  it('only reads the file again after it changed', async () => {
    const file = () => new Response('id;DEALER_NAME\\n7;The Pier', { headers: { ETag: '"monday"' } });
    const { account, requests } = setup(file(), new Response(null, { status: 304 }));

    const first = await account.all('dealers');
    const second = await account.all('dealers');

    expect(first).toEqual([{ id: '7', DEALER_NAME: 'The Pier' }]);
    expect(second).toBe(first);
    expect(requests.map(({ headers }) => headers.get('If-None-Match'))).toEqual([null, '"monday"']);
  });
`,
  extra: {
    files: {
      'lib/table.ts': `/** Rows by the names in the first line. An empty cell is nothing, and becomes \`null\`. */
export type TableRow = Readonly<Record<string, string | null>>;

/** Reads a table with semicolons. In quotes, a cell can hold those, line breaks, and quotes written twice. */
export function parseTable(text: string): readonly TableRow[] {
  const [names = [], ...rows] = cellsOf(text);
  return rows.map((row) => Object.fromEntries(names.map((name, index) => [name, row[index] || null])));
}

/** The other way around, for the stand-in. */
export function writeTable(rows: readonly TableRow[]): string {
  const names = Object.keys(rows[0] ?? {});
  const lines = rows.map((row) => names.map((name) => quoted(row[name] ?? '')).join(';'));
  return [names.join(';'), ...lines].join('\\r\\n');
}

const quoted = (cell: string) => (/[";\\r\\n]/.test(cell) ? \`"\${cell.replaceAll('"', '""')}"\` : cell);

function cellsOf(text: string): readonly (readonly string[])[] {
  const rows: string[][] = [];
  let row: string[] = [];
  // Each match is one cell, and what ends it: a semicolon, a line or the file.
  for (const [, inQuotes, plain, end] of text.matchAll(/(?:"((?:[^"]|"")*)"|([^;\\r\\n]*))(;|\\r?\\n|$)/g)) {
    row.push(inQuotes?.replaceAll('""', '"') ?? plain);
    if (end === ';') continue;
    // The end of the file matches once more, with nothing in it.
    if (row.some(Boolean)) rows.push(row);
    row = [];
  }
  return rows;
}
`,
      'lib/table.spec.ts': `import { parseTable, writeTable } from './table';

describe(parseTable, () => {
  it('reads cells with semicolons, quotes and line breaks in them', () => {
    const text = 'id;NAME;TEXT\\r\\n7;"Boat; blue";"She said ""yes"".\\nThen left."\\r\\n8;Oar;';

    expect(parseTable(text)).toEqual([
      { id: '7', NAME: 'Boat; blue', TEXT: 'She said "yes".\\nThen left.' },
      { id: '8', NAME: 'Oar', TEXT: null },
    ]);
  });

  it('finds nothing in an empty file', () => {
    expect(parseTable('')).toEqual([]);
  });

  it('gets back what was written', () => {
    const rows = [{ id: '1', TEXT: 'a;"b"\\r\\nc' }, { id: '2', TEXT: null }];

    expect(parseTable(writeTable(rows))).toEqual(rows);
  });
});
`,
    },
  },
  resources: [
    {
      entity: 'listing',
      path: 'stock',
      record: 'StockRow',
      about: 'Something a dealer has in stock.',
      cannot: ['create', 'change', 'remove'],
      note: 'The file only goes one way: dealers change their stock at home.',
      renames: NAMES.listing,
      values: {
        status: {
          live: 'AVAILABLE',
          draft: 'PREPARING',
          review: 'PREPARED',
          reserved: 'RESERVED',
          paused: 'NOT_SHOWN',
          expired: 'RUN_OUT',
        },
      },
      unknown: { views: '0', favorites: '0' },
      over: 'world.listings',
      item: 'listing',
      weights: { status: { live: 1 } },
      seed: {
        status:
          "listing.status === 'reserved' || listing.status === 'sold' ? listing.status.toUpperCase() : 'AVAILABLE'",
        type: 'listing.type',
        title: 'listing.title',
        description: 'listing.description',
        price: 'listing.price',
        previousPrice: 'undefined',
        per: 'listing.per.toUpperCase()',
        saleMode: "'FIXED_PRICE'",
        sellerId: 'listing.sellerId',
        attributes: 'listing.attributes',
        pictures: 'listing.pictures',
        videoAddress: 'undefined',
        location:
          '{ city: listing.city.name, country: listing.city.country, coordinates: listing.city.coordinates }',
        quantity: 'chance.between(1, 4)',
        endsAt: 'undefined',
        publishedAt: 'listing.publishedAt',
        bids: '0',
      },
    },
    {
      entity: 'seller',
      path: 'dealers',
      record: 'DealerRow',
      about: 'A dealer.',
      cannot: ['create', 'change', 'remove'],
      renames: NAMES.seller,
      values: {
        status: { active: 'OPEN', away: 'CLOSED_FOR_NOW' },
        kind: { professional: 'DEALER' },
      },
      over: 'world.sellers',
      item: 'seller',
      weights: { status: { active: 14, away: 1 } },
      seed: {
        name: 'seller.name',
        userId: 'seller.userId',
        kind: "'DEALER'",
        addressId: 'seller.addressId',
        city: 'seller.city.name',
        logo: 'undefined',
        cover: 'undefined',
      },
    },
    {
      entity: 'media-asset',
      path: 'photos',
      record: 'PhotoRow',
      about: 'A picture a dealer took.',
      cannot: ['create', 'change', 'remove'],
      renames: {
        kind: 'FILE_TYPE',
        picture: 'PREVIEW',
        address: 'URL',
        alt: 'CAPTION',
        credit: 'TAKEN_BY',
        bytes: 'FILE_SIZE',
        seconds: 'LENGTH',
        ownerId: 'DEALER_CONTACT_NO',
        ownerName: 'DEALER_CONTACT',
        uploadedAt: 'TAKEN_ON',
      },
      over: 'world.listings.slice(0, 90)',
      item: 'listing',
      weights: { status: { ready: 1 }, kind: { image: 1 } },
      seed: {
        name: '`stock-${ownNumber(listing.id)}.svg`',
        picture: 'listing.pictures[0]',
        address: 'listing.pictures[0].src',
        alt: 'listing.title',
        folder: "'Stock'",
        bytes: 'listing.pictures[0].src.length',
        seconds: 'undefined',
        ownerId:
          "world.sellers.find(({ id }) => id === listing.sellerId)?.userId ?? 'demo:2'",
      },
    },
  ],
};
