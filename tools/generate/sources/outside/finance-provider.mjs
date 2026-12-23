/** Lends money and insures things, and pays sellers earlier than everybody else. */
export default {
  name: 'finance-provider',
  what: 'the finance provider',
  about: 'Offers loans and insurance to buyers, and advances to sellers.',
  style: {
    names: 'camel',
    words: 'upper',
    money: 'decimal',
    date: 'day',
    picture: 'address',
    percentage: 'fraction',
  },
  dialect: {
    about:
      'Never sees our key: every request is signed with it instead, so nobody on the way can\n * change one. Dates have no time, and 4.5 percent is 0.045.',
    address: 'https://finance.invalid/partner/v1',
    imports: "import { signatureOf } from './signature';",
    beforeAsk:
      'const signature = await signatureOf(this.reach.key, `${method} ${path}`);',
    headers: "'X-Partner': this.market, 'X-Signature': signature",
    sentHeaders:
      "{ 'x-partner': 'harbour', 'x-signature': expect.stringMatching(/^[\\da-f]{64}$/) }",
    pageSize: 20,
    all: `const found: RECORD[] = [];
    let token: string | undefined = '';
    while (token !== undefined) {
      const response = await this.send('GET', \`\${this.path(resource)}?pageToken=\${token}\`);
      const answer = (await response.json()) as {
        items: readonly RECORD[];
        nextPageToken?: string;
      };
      found.push(...answer.items);
      token = answer.nextPageToken;
    }
    return found;`,
    waitFor: "Number(response.headers.get('Retry-After') ?? 2) * 1000",
    busyHeaders: "{ 'Retry-After': '4' }",
    waited: '4000',
    problemType: '{ title?: string; detail?: string }',
    problem: 'answer.detail ?? answer.title',
    standInImports: "import { signatureOf } from './signature';",
    allowed:
      "request.headers.get('X-Signature') === (await signatureOf(DEMO_KEY, `${request.method} ${url.pathname.slice('/partner/v1'.length)}${url.search}`))",
    refusal:
      "{ type: 'about:blank', title: 'Refused', status, detail: message }",
    helpers: 'const PAGE = 20;',
    page: `const start = Number(url.searchParams.get('pageToken') || 0);
  const end = start + PAGE;
  return Response.json({
    items: rows.slice(start, end),
    ...(end < rows.length && { nextPageToken: String(end) }),
  });`,
    emptyPage: 'Response.json({ items: [] })',
  },
  extra: {
    files: {
      'lib/signature.ts': `/** What somebody wrote, signed with a key only the two of us know: HMAC with SHA-256, as hexadecimal. */
export async function signatureOf(key: string, text: string): Promise<string> {
  const encoder = new TextEncoder();
  const secret = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', secret, encoder.encode(text));
  return [...new Uint8Array(signature)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
`,
      'lib/signature.spec.ts': `import { signatureOf } from './signature';

describe(signatureOf, () => {
  it('signs like everybody else does', async () => {
    const signature = await signatureOf('key', 'The quick brown fox jumps over the lazy dog');

    expect(signature).toBe('f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8');
  });

  it('gives another signature for another key', async () => {
    expect(await signatureOf('one', 'text')).not.toBe(await signatureOf('two', 'text'));
  });
});
`,
    },
  },
  resources: [
    {
      entity: 'quote',
      path: 'proposals',
      record: 'Proposal',
      prefix: 'FP-',
      about: 'What a loan or an insurance would cost.',
      big: true,
      cannot: ['remove'],
      note: 'They have to keep what they offered.',
      renames: {
        title: 'product',
        provider: 'lender',
        kind: 'productType',
        customerId: 'applicantRef',
        customerName: 'applicantName',
        listingId: 'assetRef',
        listingName: 'assetName',
        total: 'totalCost',
        monthly: 'instalment',
        interest: 'annualRate',
        months: 'termMonths',
        includes: 'benefits',
        conditions: 'termsText',
        createdAt: 'createdOn',
        validUntil: 'validThrough',
      },
      values: {
        status: {
          requested: 'SUBMITTED',
          offered: 'APPROVED',
          accepted: 'SIGNED',
          declined: 'DENIED',
          expired: 'LAPSED',
        },
        kind: { loan: 'CREDIT', insurance: 'COVER' },
      },
      over: '50',
      idOf: '`FP-${index + 1}`',
      weights: {
        status: { offered: 5, requested: 2, accepted: 3, declined: 1 },
      },
      before: `const isLoan = index % 3 !== 0;
    const listing = chance.pick(world.listings);
    const months = chance.between(1, 6) * 12;
    const rate = chance.between(19, 79) / 10;
    // Somebody who pays back every month owes about half of it on average.
    const total = isLoan
      ? listing.price.amount * (1 + ((rate / 100) * months) / 24)
      : Math.max(12, listing.price.amount * 0.04);`,
      seed: {
        title:
          "isLoan ? `Loan over ${months} months` : 'Full cover for a year'",
        provider: "isLoan ? 'Fairlane Finance' : 'Calm Cover'",
        kind: "isLoan ? 'CREDIT' : 'COVER'",
        listingId: 'listing.id',
        total: 'money(total)',
        monthly: 'isLoan ? money(total / months) : undefined',
        interest: 'isLoan ? rate : undefined',
        months: 'isLoan ? months : undefined',
        includes:
          "isLoan ? ['Pay back early for free'] : ['Theft', 'Breakage', 'Cancel any time']",
        conditions: "isLoan ? 'Subject to a short check.' : undefined",
      },
    },
    {
      entity: 'payout',
      path: 'advances',
      record: 'Advance',
      prefix: 'FA-',
      about: 'Earnings a seller got before the buyers paid.',
      cannot: ['create', 'change', 'remove'],
      renames: {
        reference: 'reference',
        sellerId: 'merchantRef',
        sellerName: 'merchantName',
        gross: 'requested',
        fees: 'discount',
        amount: 'disbursed',
        orders: 'receivables',
        accountText: 'account',
        speed: 'schedule',
        from: 'periodStart',
        to: 'periodEnd',
        createdAt: 'createdOn',
        arrivesAt: 'valueDate',
      },
      values: {
        status: {
          scheduled: 'PLANNED',
          sent: 'DISBURSED',
          paid: 'SETTLED',
          held: 'IN_REVIEW',
          cancelled: 'WITHDRAWN',
        },
      },
      over: 'world.sellers.slice(0, 30)',
      item: 'seller',
      idOf: '`FA-${index + 1}`',
      weights: {
        status: { paid: 5, sent: 2, scheduled: 1, held: 1 },
        speed: { instant: 1 },
      },
      before:
        'const gross = chance.between(400, 9_000);\n    const fees = Math.round(gross * 2.5) / 100;',
      seed: {
        reference: '`FA-${7_000 + index}`',
        sellerId: 'seller.id',
        gross: 'money(gross)',
        fees: 'money(fees)',
        amount: 'money(gross - fees)',
      },
    },
  ],
};
