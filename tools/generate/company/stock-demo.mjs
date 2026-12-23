/** Papers, suppliers, the warehouse, requisitions, recalls and budgets, like ./demo.mjs. */
export const COMPANY_STOCK_DEMO = {
  document: {
    make: `const { companies, items, employees } = demo.world.company;
    return count(120, (number) => {
      const [kind, titles, summary, text] = KINDS[(number - 1) % KINDS.length];
      const round = Math.floor((number - 1) / KINDS.length);
      const company = companies[round % companies.length];
      const item = items[(round * 7) % items.length];
      const about: Pick<Document, 'aboutKind' | 'aboutId'> =
        kind === 'contract' ? { aboutKind: 'company', aboutId: company.id }
        : kind === 'certificate' ? { aboutKind: 'item', aboutId: item.id }
        : {};
      const status = chance.weighted({ final: 11, draft: 2, review: 2, expired: 2, archived: 3, deleted: 1 });
      const isOver = status === 'expired' || status === 'archived' || status === 'deleted';
      const started = isOver ? -chance.between(500, 900) : -chance.between(20, 320);
      const visibility = kind === 'report' || kind === 'certificate'
        ? chance.weighted({ everyone: 5, 'signed-in': 2, company: 2, certain: 1 })
        : kind === 'policy' || kind === 'handbook' ? 'company' : 'certain';
      const hasEnd = kind === 'contract' || kind === 'certificate';
      return {
        ...about,
        id: \`demo:\${number}\`,
        number: \`D-\${2_000 + number}\`,
        kind,
        status,
        visibility,
        title: round < titles.length ? titles[round] : \`\${titles[round % titles.length]} \${Math.floor(round / titles.length) + 1}\`,
        summary,
        text,
        fileName: hasEnd || kind === 'record' || kind === 'report' ? \`\${kind}-\${2_000 + number}.pdf\` : undefined,
        ownerId: employees[round % employees.length].id,
        version: chance.between(1, 5),
        amount: kind === 'contract' ? demo.money(chance.between(4, 90) * 250) : undefined,
        startsAt: demo.at(started),
        endsAt: hasEnd ? demo.at(isOver ? -chance.between(1, 90) : chance.between(5, 400)) : undefined,
        keepUntil: kind === 'handbook' || kind === 'policy' ? undefined : demo.at(status === 'deleted' || (isOver && chance.happens(0.4)) ? -chance.between(1, 60) : chance.between(300, 2_500)),
        confirmedByIds: kind === 'policy' && status === 'final' ? chance.some(employees, 9).map(({ id }) => id) : [],
        updatedAt: demo.at(-chance.mostlyLow(1, 200)),
      };
    });`,
    before: `const KINDS = [
      ['contract', ['Rental contract', 'Care of the machines', 'Stand at the fair'], 'Prices are fixed for a year.', 'Both sides can end this with three months’ notice. Whoever is late pays one percent a day.'],
      ['policy', ['How we treat data', 'Gifts and invitations', 'Working from home', 'Speaking up', 'Travelling for work'], 'Everybody reads this once a year.', 'Keep what you know about customers to yourself. Ask when you aren’t sure.'],
      ['handbook', ['How we handle returns', 'Opening a store in the morning', 'When somebody is hurt', 'Packing fragile things', 'Counting a shelf', 'Closing a till'], 'Step by step, for the first time you do it.', 'Read it once before you start. Ask somebody to watch you the first time.'],
      ['certificate', ['Certificate of conformity', 'Safety test', 'Material test'], 'Tested by an outside laboratory.', undefined],
      ['record', ['Record of processing', 'Accident report', 'Waste report', 'Visitor list'], 'We have to be able to show this.', undefined],
      ['report', ['Our year', 'What we throw away', 'Where our goods come from'], 'What we did, in numbers.', 'We repaired more than we sold for the first time. The rest is in the file.'],
    ] as const;`,
    begin: { number: '`D-${2_000 + number}`', version: '1' },
    settle: {
      visibility: "item.visibility ?? 'certain'",
      aboutName:
        'item.aboutKind && item.aboutId ? demo.nameOf(item.aboutKind, item.aboutId) : undefined',
    },
    problem: 'documentProblem(after, before, new Date(demo.at(0)))',
    uses: ['documentProblem'],
    draft: {
      title: 'Rules of the pier',
      kind: 'policy',
      text: 'No running.',
      ownerId: 'demo:3',
      keepUntil: '2030-01-01T00:00:00Z',
    },
    expects: { version: 1, confirmedByIds: [], visibility: 'certain' },
    tests: `
  it('keeps what has to be kept', async () => {
    const source = setup();
    const { id } = await source.create(draft);
    await source.change(id, { status: 'final' });
    await source.change(id, { status: 'archived' });

    await expect(source.change(id, { status: 'deleted' })).rejects.toMatchObject({ status: 409, message: 'This has to be kept for longer' });
  });`,
  },

  company: {
    few: true,
    make: `const { companies } = demo.world.company;
    return companies.map(({ id, name, industry, status, memberIds, managerId }, index) => {
      const [contactId] = memberIds;
      const contact = demo.world.people.find((person) => person.id === contactId) ?? demo.world.people[0];
      return {
        id,
        name,
        industry,
        status,
        memberIds,
        number: \`K-\${301 + index}\`,
        taxNumber: \`XX 204 118 \${String(index + 1).padStart(2, '0')}\`,
        logo: drawLogo(name, (index * 67) % 360),
        contactId,
        managerId: status === 'prospect' ? undefined : managerId,
        addressId: contact.addressId,
        city: contact.city.name,
        note: index % 3 === 0 ? chance.pick(NOTES) : undefined,
        since: demo.at(status === 'prospect' ? -chance.between(2, 40) : -chance.between(60, 1_500)),
      };
    });`,
    before: `const NOTES = ['Wants a stand near the entrance.', 'Visit once a quarter.', 'Call before noon.', 'They pay for all their schools together.'];`,
    from: ['drawLogo'],
    begin: { number: '`K-${300 + number}`' },
    problem: 'companyProblem(after)',
    uses: ['companyProblem'],
    draft: {
      name: 'Pier Theatre',
      industry: 'hospitality',
      contactId: 'demo:1',
      memberIds: ['demo:1'],
      city: 'Port Alder',
    },
    expects: { number: 'K-325', contactName: 'Ada Field' },
    tests: `
  it('needs a contact among their own people before we work together', async () => {
    const source = setup();
    const { id } = await source.create({ ...draft, contactId: 'demo:5' });

    await expect(source.change(id, { status: 'active' })).rejects.toMatchObject({ status: 409 });
    expect(await source.change(id, { status: 'active', memberIds: ['demo:1', 'demo:5'] })).toMatchObject({ status: 'active' });
  });`,
  },

  supplier: {
    make: `const { suppliers, items } = demo.world.company;
    return suppliers.map(({ id, name, status, city, street }, index) => {
      const sold = items.filter(({ supplierId }) => supplierId === id).map(({ listing }) => listing.categoryName);
      return {
        id,
        name,
        status,
        street,
        number: \`L-\${701 + index}\`,
        logo: drawLogo(name, (index * 59) % 360),
        contactName: personName(100 + index),
        email: \`orders@\${name.toLowerCase().replace(/[^a-z]+/g, '-')}.invalid\`,
        phone: \`+447700901\${100 + index}\`,
        city: city.name,
        country: city.country,
        goods: sold.length ? [...new Set(sold)].slice(0, 4) : ['Packaging'],
        minimumOrder: demo.money(chance.between(1, 10) * 25),
        deliveryDays: chance.between(2, 21),
        paymentDays: chance.pick([14, 30, 30, 60]),
        onTime: status === 'blocked' ? chance.between(55, 75) : chance.between(82, 100),
        faulty: status === 'blocked' ? chance.between(9, 16) : Math.round(chance.mostlyLow(0, 7)),
        note: chance.happens(0.3) ? chance.pick(['Closed in August.', 'Ask for the green list.', 'Only takes orders by phone on Fridays.']) : undefined,
        since: demo.at(-chance.between(30, 2_400)),
      };
    });`,
    from: ['drawLogo', 'personName'],
    begin: { number: '`L-${700 + number}`', onTime: '100' },
    problem: 'supplierProblem(after)',
    uses: ['supplierProblem'],
    few: true,
    draft: {
      name: 'Pellworth Ropes',
      contactName: 'Nell Marsh',
      email: 'nell@ropes.invalid',
      street: '3 Ferry Quay',
      city: 'Port Alder',
      country: 'ES',
      goods: ['Ropes'],
      minimumOrder: { amount: 50, currency: 'EUR' },
      deliveryDays: 5,
      paymentDays: 30,
    },
    expects: { number: 'L-725', onTime: 100 },
  },

  'storage-place': {
    make: `return demo.world.company.places.map(({ id, name, zone, storeId, column, row, capacity, used }, index) => {
      const status = !used && zone === 'shelf' ? ('closed' as const) : index % 19 === 11 ? ('blocked' as const) : ('open' as const);
      return {
        id,
        code: name,
        zone,
        status: name === 'COLD-2' ? ('closed' as const) : status,
        storeId,
        column,
        row,
        capacity,
        used,
        note: status === 'blocked' ? 'A beam is bent. Take things out, put nothing in' : zone === 'bulk' ? 'Only for pallets' : undefined,
      };
    });`,
    problem: 'storagePlaceProblem(after)',
    uses: ['storagePlaceProblem'],
    few: true,
    draft: { code: 'PIER-1', zone: 'bulk', capacity: 40, column: 3, row: 6 },
    expects: { used: 0 },
    tests: `
  it('knows how much is in each', async () => {
    const { world } = createDemoConnection({ now: fixedClock().now }).market(harbour);
    const { items } = await setup().list({ pageSize: 200 });

    const inAll = world.company.stock.reduce((sum, { quantity }) => sum + quantity, 0);
    expect(items.reduce((sum, { used }) => sum + used, 0)).toBe(inAll);
    expect(items.map(storagePlaceProblem).filter(Boolean)).toEqual([]);
  });`,
  },

  'stock-item': {
    make: `return demo.world.company.stock.map(({ cost, ...stock }) => ({
      ...stock,
      unitCost: cost,
      batch: chance.happens(0.4) ? \`B-26-\${String(chance.between(1, 12)).padStart(2, '0')}\` : undefined,
      countedAt: chance.happens(0.8) ? demo.at(-chance.between(3, 200)) : undefined,
      updatedAt: demo.at(-chance.mostlyLow(0.1, 30)),
    }));`,
    helpers: `const { items } = demo.world.company;
  const numberOf = (itemId: string) =>
    demo.opened<{ readonly id: string; readonly number: string }>('item')?.get(itemId)?.number ??
    items.find(({ id }) => id === itemId)?.number ??
    itemId;`,
    settle: { itemNumber: 'numberOf(item.itemId)' },
    problem: 'stockItemProblem(after)',
    uses: ['stockItemProblem'],
    draft: {
      itemId: 'demo:1',
      placeId: 'demo:2',
      quantity: 12,
      reorderAt: 4,
      reorderTo: 20,
      unitCost: { amount: 9, currency: 'EUR' },
      batch: 'B-26-01',
    },
    expects: { itemNumber: 'N-1001', placeName: 'A-01-2', reserved: 0 },
    tests: `
  it('never goes below zero', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { quantity: -1 })).rejects.toMatchObject({ status: 409 });

    expect(await source.find([id])).toMatchObject([{ quantity: 12 }]);
  });

  it('has something to reorder, and expects what was ordered', async () => {
    const { world } = createDemoConnection({ now: fixedClock().now }).market(harbour);
    const { items } = await setup().list({ pageSize: 200 });

    const coming = world.company.purchaseOrders
      .filter(({ status }) => ['ordered', 'partly-received'].includes(status))
      .reduce((sum, order) => sum + openQuantity(order), 0);
    expect(items.reduce((sum, { onOrder }) => sum + onOrder, 0)).toBe(coming);
    expect(items.filter(isRunningLow).length).toBeGreaterThan(5);
    expect(items.map(stockItemProblem).filter(Boolean)).toEqual([]);
  });

  function openQuantity({ lines }: { readonly lines: readonly { readonly quantity: number; readonly received: number }[] }) {
    return lines.reduce((sum, { quantity, received }) => sum + quantity - received, 0);
  }`,
    testUses: ['isRunningLow'],
  },

  'purchase-order': {
    make: `const { purchaseOrders, employees, stores } = demo.world.company;
    return purchaseOrders.map((made, index) => {
      const { created, expected, ...order } = made;
      const isAgreed = !['draft', 'waiting', 'cancelled'].includes(order.status);
      return {
        ...order,
        orderedById: employees[BUYERS[index % BUYERS.length]].id,
        approvedById: isAgreed ? (index % 4 ? employees[0] : employees[1]).id : undefined,
        lines: order.lines.map((line) => ({ ...line, itemName: '' })),
        storeId: index % 9 === 4 ? stores[index % 5].id : undefined,
        note: chance.happens(0.3) ? chance.pick(['Please deliver before noon.', 'Same as last time.', 'Call before you come.']) : undefined,
        answer: order.status === 'cancelled' ? 'We still have enough of these.' : undefined,
        createdAt: demo.at(created),
        expectedAt: demo.at(expected),
        receivedAt: order.status === 'received' ? demo.at(expected + chance.between(-2, 3)) : undefined,
      };
    });`,
    before: `/** Who orders goods, by their place among the people who work here. */
    const BUYERS = [2, 7, 8];`,
    begin: { number: '`B-${6_000 + number}`' },
    settle: {
      total: 'purchaseOrderTotal(item.lines, market.currency)',
      receivedAt:
        "item.receivedAt ?? (item.status === 'received' ? demo.at(0) : undefined)",
    },
    problem: 'purchaseOrderProblem(after, before)',
    uses: ['purchaseOrderProblem', 'purchaseOrderTotal'],
    draft: {
      supplierId: 'demo:1',
      orderedById: 'demo:3',
      lines: [
        {
          itemId: 'demo:1',
          itemName: '',
          quantity: 5,
          received: 0,
          price: { amount: 30, currency: 'EUR' },
        },
      ],
      note: 'Ring the bell.',
      expectedAt: '2026-03-20T12:00:00Z',
    },
    expects: { number: 'B-6081', total: { amount: 150, currency: 'EUR' } },
    tests: `
  it('needs somebody else when it is large', async () => {
    const source = setup();
    const [line] = draft.lines;
    const { id } = await source.create({ ...draft, lines: [{ ...line, quantity: 50 }] });
    await source.change(id, { status: 'waiting' });

    await expect(source.change(id, { status: 'approved' })).rejects.toMatchObject({ status: 409 });
    await expect(source.change(id, { status: 'approved', approvedById: 'demo:3' })).rejects.toMatchObject({ status: 409 });
    expect(await source.change(id, { status: 'approved', approvedById: 'demo:27' })).toMatchObject({ status: 'approved' });
  });

  it('only orders items that exist, from who delivers them', async () => {
    const { world } = createDemoConnection({ now: fixedClock().now }).market(harbour);
    const { items } = await setup().list({ pageSize: 200 });

    const others = items.flatMap(({ supplierId, lines }) =>
      lines.filter(({ itemId }) => world.company.items.find(({ id }) => id === itemId)?.supplierId !== supplierId),
    );
    expect(others).toEqual([]);
    expect(items.map((order) => purchaseOrderProblem(order)).filter(Boolean)).toEqual([]);
  });`,
  },

  'supplier-price': {
    make: `const { suppliers, items } = demo.world.company;
    return count(150, (number) => {
      const item = items[(number - 1) % items.length];
      const second = number > items.length;
      const supplierId = second ? suppliers[number % suppliers.length].id : item.supplierId;
      const status = second ? chance.weighted({ asked: 2, offered: 4, agreed: 3, ended: 2 }) : ('agreed' as const);
      return {
        id: \`demo:\${number}\`,
        supplierId,
        itemId: item.id,
        status,
        supplierCode: chance.happens(0.7) ? \`S-\${1_000 + number}\` : undefined,
        price: demo.money(Math.max(1, Math.round(item.cost.amount * (second ? 1 + chance.next() * 0.2 : 1)))),
        minimumQuantity: chance.pick([1, 5, 10, 25]),
        deliveryDays: chance.between(2, 21),
        preferred: !second,
        validUntil: demo.at(status === 'ended' ? -chance.between(1, 90) : chance.between(30, 300)),
        note: chance.happens(0.2) ? 'Cheaper by the pallet.' : undefined,
        updatedAt: demo.at(-chance.mostlyLow(1, 90)),
      };
    });`,
    problem: 'supplierPriceProblem(after)',
    uses: ['supplierPriceProblem'],
    draft: {
      supplierId: 'demo:1',
      itemId: 'demo:2',
      price: { amount: 12, currency: 'EUR' },
      minimumQuantity: 5,
      deliveryDays: 4,
      preferred: false,
      note: 'By the box.',
    },
  },

  'stock-movement': {
    make: `const { stock, employees } = demo.world.company;
    return count(160, (number) => {
      const { id: stockItemId, placeId } = stock[(number * 7) % stock.length];
      const kind = KINDS[number % KINDS.length];
      const status = number % 11 === 0 ? ('planned' as const) : number % 17 === 0 ? ('cancelled' as const) : ('done' as const);
      return {
        id: \`demo:\${number}\`,
        stockItemId,
        kind,
        status,
        quantity: chance.between(1, 12),
        byId: employees[number % employees.length].id,
        fromPlaceId: kind === 'moved' || kind === 'sold' ? placeId : undefined,
        toPlaceId: kind === 'moved' ? \`demo:\${(Number(placeId.slice(5)) % 36) + 1}\` : kind === 'received' ? placeId : undefined,
        reason: kind === 'written-off' ? 'Dropped from the shelf.' : kind === 'counted' ? 'Stocktaking.' : undefined,
        movedAt: demo.at(status === 'planned' ? 0 : -chance.mostlyLow(0.1, 90)),
      };
    });`,
    before: `const KINDS = ['received', 'sold', 'sold', 'moved', 'sold', 'counted', 'returned', 'written-off'] as const;`,
    problem: 'stockMovementProblem(after)',
    uses: ['stockMovementProblem'],
    draft: {
      stockItemId: 'demo:1',
      kind: 'received',
      quantity: 4,
      byId: 'demo:3',
      reason: 'Late delivery.',
      movedAt: '2026-03-09T09:00:00Z',
    },
  },

  requisition: {
    make: `const { companies, employees } = demo.world.company;
    const { listings } = demo.world;
    return count(90, (number) => {
      const company = companies[number % companies.length];
      const listing = listings[(number * 5) % listings.length];
      const status = chance.weighted({ draft: 2, waiting: 4, approved: 3, rejected: 1, ordered: 4, cancelled: 1 });
      const isDecided = status === 'approved' || status === 'ordered' || status === 'rejected';
      return {
        id: \`demo:\${number}\`,
        title: listing.title,
        requesterId: company.memberIds[number % company.memberIds.length],
        companyId: company.id,
        listingId: listing.id,
        status,
        quantity: chance.between(1, 8),
        unitPrice: listing.price,
        reason: chance.happens(0.6) ? chance.pick(['The old one broke.', 'We have new people.', 'For the second room.']) : undefined,
        approverId: isDecided ? employees[number % employees.length].id : undefined,
        answer: status === 'rejected' ? 'Not before next quarter.' : undefined,
        neededBy: demo.at(chance.between(3, 60)),
        createdAt: demo.at(-chance.mostlyLow(0.5, 60)),
      };
    });`,
    settle: {
      total:
        '{ ...item.unitPrice, amount: Math.round(item.quantity * item.unitPrice.amount * 100) / 100 }',
    },
    problem: 'requisitionProblem(after)',
    uses: ['requisitionProblem'],
    draft: {
      title: 'A second workbench',
      requesterId: 'demo:1',
      companyId: 'demo:1',
      quantity: 2,
      unitPrice: { amount: 90, currency: 'EUR' },
    },
    expects: { total: { amount: 180, currency: 'EUR' } },
  },

  recall: {
    few: true,
    make: `const { items, employees } = demo.world.company;
    return CASES.map(([title, reason, risk, remedy, status], index) => {
      const sold = chance.between(20, 400);
      return {
        id: \`demo:\${index + 1}\`,
        number: \`R-\${401 + index}\`,
        title,
        itemId: items[(index * 11) % items.length].id,
        status,
        risk,
        remedy,
        reason,
        instructions: 'Stop using it and bring it to any of our stores.',
        batches: [\`B-26-\${String((index % 12) + 1).padStart(2, '0')}\`],
        sold,
        returned: status === 'done' ? sold - chance.between(0, 8) : status === 'open' ? chance.between(0, 15) : 0,
        ownerId: employees[index % employees.length].id,
        startedAt: status === 'open' || status === 'done' ? demo.at(-chance.between(3, 200)) : undefined,
      };
    });`,
    before: `const CASES = [
      ['Handle can come loose', 'A screw was not tightened.', 'serious', 'repair', 'open'],
      ['Cable can overheat', 'The plug can get hot.', 'dangerous', 'refund', 'open'],
      ['Sharp edge', 'An edge was not ground.', 'low', 'replace', 'done'],
      ['Wrong label', 'The washing temperature is wrong.', 'low', 'refund', 'done'],
      ['Battery can swell', 'One batch of cells is faulty.', 'dangerous', 'replace', 'open'],
      ['Leg can break', 'The wood has a crack.', 'serious', 'replace', 'draft'],
      ['Paint comes off', 'The primer was left out.', 'low', 'repair', 'cancelled'],
      ['Clip does not hold', 'The spring is too weak.', 'serious', 'repair', 'done'],
    ] as const;`,
    begin: { number: '`R-${400 + number}`' },
    settle: {
      startedAt:
        "item.startedAt ?? (item.status === 'open' ? demo.at(0) : undefined)",
    },
    problem: 'recallProblem(after)',
    uses: ['recallProblem'],
    draft: {
      title: 'Lid can jam',
      itemId: 'demo:1',
      risk: 'low',
      reason: 'The hinge is stiff.',
      remedy: 'repair',
      batches: ['B-26-01'],
      sold: 40,
      ownerId: 'demo:3',
    },
    expects: { number: 'R-409', returned: 0 },
  },

  budget: {
    make: `const { companies } = demo.world.company;
    return count(72, (number) => {
      const company = companies[(number - 1) % companies.length];
      const amount = chance.between(1, 40) * 500;
      const status = chance.weighted({ planned: 2, active: 7, closed: 2, archived: 1 });
      return {
        id: \`demo:\${number}\`,
        title: TITLES[number % TITLES.length],
        companyId: company.id,
        team: TEAMS[number % TEAMS.length],
        period: chance.pick(['month', 'quarter', 'year'] as const),
        status,
        amount: demo.money(amount),
        spent: demo.money(status === 'planned' ? 0 : Math.round(amount * (0.2 + chance.next() * 0.9))),
        warnAt: chance.pick([70, 80, 90]),
        ownerId: company.memberIds[0],
        startsAt: demo.at(status === 'planned' ? 10 : -chance.between(20, 200)),
        endsAt: demo.at(status === 'closed' || status === 'archived' ? -chance.between(1, 19) : chance.between(30, 300)),
      };
    });`,
    before: `const TITLES = ['Office supplies', 'Workshop tools', 'Travel', 'Furniture', 'Cleaning', 'Safety'];
    const TEAMS = ['Front desk', 'Workshop', 'Teaching', 'Kitchen'];`,
    problem: 'budgetProblem(after)',
    uses: ['budgetProblem'],
    draft: {
      title: 'Books',
      companyId: 'demo:1',
      period: 'year',
      amount: { amount: 900, currency: 'EUR' },
      warnAt: 80,
      ownerId: 'demo:1',
      startsAt: '2026-04-01T00:00:00Z',
      endsAt: '2026-12-31T00:00:00Z',
    },
  },
};
