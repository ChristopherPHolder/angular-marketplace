/** Moves the money: charges, transfers to sellers, invoices and disputes. */
export default {
  name: 'payment-provider',
  what: 'the payment provider',
  about: 'Takes the money of buyers and passes it on to sellers.',
  style: {
    names: 'snake',
    money: 'minor',
    date: 'seconds',
    picture: 'address',
  },
  dialect: {
    about:
      'Continues after the last thing it sent, and counts amounts in cents and moments in\n * seconds. A request with a key it has seen before does nothing twice.',
    address: 'https://payments.invalid/v1',
    headers:
      "Authorization: `Basic ${btoa(`${this.reach.key}:`)}`, ...(method !== 'GET' && { 'Idempotency-Key': once })",
    once: true,
    sentHeaders: "{ authorization: `Basic ${btoa('secret:')}` }",
    pageSize: 100,
    all: `const found: RECORD[] = [];
    let isMore = true;
    while (isMore) {
      const last = found.at(-1)?.id;
      const from = last ? \`&starting_after=\${last}\` : '';
      const response = await this.send('GET', \`\${this.path(resource)}?limit=100\${from}\`);
      const answer = (await response.json()) as { data: readonly RECORD[]; has_more: boolean };
      found.push(...answer.data);
      isMore = answer.has_more;
    }
    return found;`,
    change: 'POST',
    waitFor: "Number(response.headers.get('Retry-After') ?? 1) * 1000",
    busyHeaders: "{ 'Retry-After': '1' }",
    waited: '1000',
    problemType: '{ error?: { message: string } }',
    problem: 'answer.error?.message',
    allowed:
      "request.headers.get('Authorization') === `Basic ${btoa(`${DEMO_KEY}:`)}`",
    refusal: "{ error: { type: 'invalid_request', message } }",
    page: `const after = url.searchParams.get('starting_after');
  const start = after ? rows.findIndex(({ id }) => id === after) + 1 : 0;
  const end = start + Number(url.searchParams.get('limit') ?? 100);
  return Response.json({ data: rows.slice(start, end), has_more: end < rows.length });`,
    // Somebody who asks twice because the first answer got lost must not pay twice.
    standInFields: 'private readonly answered = new Map<string, Response>();',
    routes: `const once = request.headers.get('Idempotency-Key');
    const before = once && this.answered.get(once);
    if (before) return before.clone();`,
    emptyPage: 'Response.json({ data: [], has_more: false })',
  },
  tests: `
  it('sends the same key again when it has to try twice, so nobody pays twice', async () => {
    const { account, requests } = setup(
      new Response('{}', { status: 429 }),
      Response.json({ id: 'ch_1' }),
    );

    await account.change('charges', 'ch_1', {} as ChargeInput);

    const keys = requests.map(({ headers }) => headers.get('Idempotency-Key'));
    expect(keys[0]).toMatch(/^[\\da-f-]{36}$/);
    expect(keys[1]).toBe(keys[0]);
  });
`,
  testImports: `import type { ChargeInput } from './charges';`,
  resources: [
    {
      entity: 'payment',
      path: 'charges',
      record: 'Charge',
      prefix: 'ch_',
      about: 'Money somebody paid, or is about to.',
      cannot: ['remove'],
      big: true,
      renames: {
        payerId: 'customer_id',
        payerName: 'customer_name',
        orderId: 'order_ref',
        orderName: 'order_number',
        refunded: 'amount_refunded',
        method: 'method_type',
        methodText: 'method_details',
        risk: 'risk_score',
        createdAt: 'created',
        settledAt: 'available_on',
      },
      values: {
        status: {
          pending: 'requires_action',
          authorized: 'requires_capture',
          paid: 'succeeded',
          failed: 'failed',
          cancelled: 'canceled',
          'partly-refunded': 'partially_refunded',
        },
        method: {
          card: 'card',
          'bank-transfer': 'bank_debit',
          wallet: 'wallet',
          'gift-card': 'voucher',
          installments: 'pay_later',
        },
      },
      over: 'world.orders',
      item: 'order',
      idOf: '`ch_${index + 1}`',
      weights: {
        status: {
          paid: 20,
          pending: 1,
          authorized: 2,
          refunded: 1,
          'partly-refunded': 1,
          disputed: 1,
          failed: 1,
        },
        purpose: { order: 1 },
        method: { card: 5, 'bank-transfer': 2, wallet: 2, installments: 1 },
      },
      seed: {
        reference: '`P-${88_100 + index}`',
        orderId: 'order.id',
        payerId: 'order.buyerId',
        amount: 'order.total',
        refunded: 'undefined',
        createdAt: 'order.placedAt',
        settledAt: 'undefined',
      },
      fresh: { reference: '`P-${numberIn(id)}`' },
    },
    {
      entity: 'payout',
      path: 'transfers',
      record: 'Transfer',
      prefix: 'tr_',
      about: 'What a seller earned, on its way to them.',
      cannot: ['change', 'remove'],
      renames: {
        sellerId: 'destination',
        sellerName: 'destination_name',
        gross: 'amount_gross',
        fees: 'application_fee',
        amount: 'amount_net',
        orders: 'charges_count',
        accountText: 'bank_account',
        speed: 'method',
        from: 'period_start',
        to: 'period_end',
        createdAt: 'created',
        arrivesAt: 'arrival_date',
      },
      values: {
        status: {
          scheduled: 'pending',
          sent: 'in_transit',
          cancelled: 'canceled',
          held: 'on_hold',
        },
      },
      over: 'world.sellers',
      item: 'seller',
      idOf: '`tr_${index + 1}`',
      weights: { status: { paid: 6, sent: 2, scheduled: 2, held: 1 } },
      before:
        'const gross = chance.between(120, 4_800);\n    const fees = Math.round(gross * 8) / 100;',
      seed: {
        reference: '`U-${2_200 + index}`',
        sellerId: 'seller.id',
        gross: 'money(gross)',
        fees: 'money(fees)',
        amount: 'money(gross - fees)',
      },
      fresh: {
        reference: '`U-${numberIn(id)}`',
        fees: 'money(gross * 0.08)',
        amount: 'money(gross * 0.92)',
      },
      freshBefore: 'const gross = input.amount_gross.value / 100;',
    },
    {
      entity: 'invoice',
      path: 'invoices',
      record: 'ProviderInvoice',
      prefix: 'in_',
      about: 'What was bought, on paper.',
      cannot: ['remove'],
      renames: {
        orderId: 'order_ref',
        orderName: 'order_number',
        issuer: 'issued_by',
        recipient: 'billed_to',
        kind: 'type',
        net: 'subtotal',
        taxRate: 'tax_percent',
        issuedAt: 'created',
        dueAt: 'due_date',
        paidAt: 'paid_at',
        'lines.text': 'description',
        'lines.price': 'unit_amount',
      },
      values: { status: { cancelled: 'void', overdue: 'past_due' } },
      over: 'world.orders.slice(0, 90)',
      item: 'order',
      idOf: '`in_${index + 1}`',
      weights: {
        status: { paid: 8, open: 2, overdue: 1 },
        kind: { purchase: 1 },
      },
      seed: {
        number: '`INV-${3_000 + index}`',
        orderId: 'order.id',
        issuer: "world.nameOf('seller', order.sellerId) ?? ''",
        recipient: "world.nameOf('user', order.buyerId) ?? ''",
        lines:
          'order.lines.map(({ listing, quantity }) => ({ text: listing.title, quantity, price: listing.price }))',
        net: 'money(order.total.amount - order.tax.amount)',
        tax: 'order.tax',
        total: 'order.total',
        taxRate: '20',
        issuedAt: 'order.placedAt',
        dueAt: 'at(chance.between(1, 30))',
        paidAt: 'undefined',
      },
      freshBefore:
        'const net = input.lines.reduce((all, { unit_amount, quantity }) => all + (unit_amount.value * quantity) / 100, 0);\n  const tax = (net * input.tax_percent) / 100;',
      fresh: {
        number: '`INV-${numberIn(id)}`',
        net: 'money(net)',
        tax: 'money(tax)',
        total: 'money(net + tax)',
      },
    },
    {
      entity: 'claim',
      path: 'disputes',
      record: 'Dispute',
      prefix: 'dp_',
      about: 'Somebody wants their money back.',
      cannot: ['create', 'remove'],
      renames: {
        orderId: 'order_ref',
        orderName: 'order_number',
        openedById: 'customer_id',
        openedByName: 'customer_name',
        wish: 'requested_outcome',
        evidence: 'evidence_files',
        decision: 'resolution',
        openedAt: 'created',
        answerBy: 'evidence_due_by',
      },
      values: {
        reason: {
          'not-arrived': 'product_not_received',
          'not-as-described': 'product_unacceptable',
          'unknown-payment': 'fraudulent',
        },
        status: {
          'waiting-for-seller': 'needs_response',
          'waiting-for-buyer': 'under_review',
          decided: 'closed',
        },
      },
      over: '40',
      item: '_',
      idOf: '`dp_${index + 1}`',
      weights: {
        status: {
          open: 2,
          'waiting-for-seller': 3,
          'waiting-for-buyer': 2,
          escalated: 1,
          decided: 4,
        },
      },
      before: 'const order = chance.pick(world.orders);',
      seed: {
        orderId: 'order.id',
        openedById: 'order.buyerId',
        amount: 'order.total',
        decision: 'undefined',
      },
    },
  ],
};
