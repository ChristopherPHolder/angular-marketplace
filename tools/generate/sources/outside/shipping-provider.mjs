/** Brings parcels from one place to another and says where they are. */
export default {
  name: 'shipping-provider',
  what: 'the shipping provider',
  about: 'Brings parcels and freight to buyers, and says what that costs.',
  style: {
    names: 'pascal',
    words: 'pascal',
    money: 'decimal',
    date: 'iso',
    picture: 'address',
  },
  dialect: {
    about:
      'Counts pages from one and says in the headers how many there are. Weighs in grams.\n * Whoever asks too often is told the second it may go on.',
    address: 'https://shipping.invalid/rest/2',
    headers: "'X-Api-Key': this.reach.key",
    sentHeaders: "{ 'x-api-key': 'secret' }",
    pageSize: 25,
    all: `const found: RECORD[] = [];
    let page = 0;
    let pages = 1;
    while (page < pages) {
      const response = await this.send('GET', \`\${this.path(resource)}?page=\${++page}&per_page=25\`);
      found.push(...((await response.json()) as readonly RECORD[]));
      pages = Number(response.headers.get('X-Total-Pages') ?? 1);
    }
    return found;`,
    waitFor:
      "Math.max(0, Number(response.headers.get('X-RateLimit-Reset')) * 1000 - this.reach.now().getTime())",
    busyHeaders: "{ 'X-RateLimit-Reset': String(now().getTime() / 1000 + 3) }",
    waited: '3000',
    problemType: '{ Code?: string; Detail?: string }',
    problem: 'answer.Detail',
    allowed: "request.headers.get('X-Api-Key') === DEMO_KEY",
    refusal: '{ Code: `E${status}`, Detail: message }',
    refused:
      "Response.json({ Code: 'E400', Detail: 'Not today' }, { status: 400 })",
    page: `const size = Number(url.searchParams.get('per_page') ?? 25);
  const start = (Number(url.searchParams.get('page') ?? 1) - 1) * size;
  return Response.json(rows.slice(start, start + size), {
    headers: { 'X-Total-Pages': String(Math.ceil(rows.length / size)) },
  });`,
    emptyPage: 'Response.json([])',
  },
  resources: [
    {
      entity: 'shipment',
      path: 'consignments',
      record: 'Consignment',
      prefix: 'C',
      about: 'A parcel, or a few, on their way.',
      big: true,
      cannot: ['remove'],
      note: 'A label that was printed stays printed.',
      renames: {
        trackingNumber: 'TrackingCode',
        orderId: 'Reference',
        orderName: 'ReferenceText',
        carrier: 'CarrierName',
        fromAddressId: 'PickupRef',
        fromAddressName: 'PickupAddress',
        toAddressId: 'DropOffRef',
        toAddressName: 'DropOffAddress',
        weight: 'WeightGrams',
        cost: 'Charge',
        events: 'Scans',
        sentAt: 'CollectedAt',
        expectedAt: 'EstimatedArrival',
        'events.at': 'Time',
        'events.place': 'Depot',
        'events.text': 'Message',
      },
      values: {
        status: {
          preparing: 'LabelCreated',
          sent: 'InTransit',
          'out-for-delivery': 'OutForDelivery',
          delayed: 'Exception',
          cancelled: 'Voided',
        },
      },
      as: { weight: 'grams' },
      over: 'world.orders',
      item: 'order',
      idOf: '`C${index + 1}`',
      before: `const seller = world.sellers.find(({ id }) => id === order.sellerId);
    const isOver = ['delivered', 'returned', 'cancelled'].includes(order.status);
    const isOnItsWay = isOver || order.status === 'shipped';`,
      weights: { direction: { outbound: 9, return: 1 } },
      seed: {
        status: 'STATUS[order.status]',
        trackingNumber: '`TR ${4_400 + index} ${chance.between(100, 999)}`',
        orderId: 'order.id',
        fromAddressId: "seller?.addressId ?? 'demo:2'",
        toAddressId: 'order.addressId',
        sentAt: 'isOnItsWay ? order.placedAt : undefined',
        expectedAt:
          "order.status === 'shipped' ? at(chance.between(1, 4)) : undefined",
        events:
          "(isOnItsWay ? ['Picked up', 'Sorted'] : []).map((text, step) => ({ at: order.placedAt, place: seller && step === 0 ? seller.city.name : 'Rivermouth', text }))",
      },
      constants: `const STATUS = { placed: 'LabelCreated', paid: 'LabelCreated', preparing: 'LabelCreated', ready: 'LabelCreated', shipped: 'InTransit', delivered: 'Delivered', returned: 'Returned', cancelled: 'Voided' };`,
    },
    {
      entity: 'quote',
      path: 'rates',
      record: 'Rate',
      prefix: 'R',
      about: 'What a transport would cost.',
      cannot: ['remove'],
      renames: {
        title: 'ServiceName',
        provider: 'CarrierName',
        kind: 'ServiceType',
        customerId: 'CustomerRef',
        customerName: 'CustomerText',
        listingId: 'GoodsRef',
        listingName: 'GoodsText',
        total: 'Price',
        monthly: 'MonthlyPrice',
        interest: 'InterestRate',
        months: 'TermMonths',
        includes: 'Extras',
        conditions: 'Terms',
        createdAt: 'CalculatedAt',
        validUntil: 'ExpiresAt',
      },
      over: '45',
      idOf: '`R${index + 1}`',
      weights: {
        kind: { transport: 1 },
        status: { offered: 5, requested: 1, accepted: 2, expired: 1 },
      },
      seed: {
        title:
          "chance.pick(['Door to door', 'To the nearest depot', 'Two people carry it in', 'Overnight'])",
        provider: "chance.pick(['Swift Parcel', 'Heavy Haul', 'Bike Courier'])",
        listingId: 'chance.pick(world.listings).id',
        total: 'money(chance.between(12, 480))',
        monthly: 'undefined',
        interest: 'undefined',
        months: 'undefined',
        includes:
          "chance.some(['Pickup', 'Insurance', 'A call before', 'Two people'], 2)",
      },
    },
  ],
};
