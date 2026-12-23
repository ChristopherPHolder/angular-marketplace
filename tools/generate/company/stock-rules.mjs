/** Papers, suppliers, the warehouse, requisitions, recalls and budgets, like ./rules.mjs. */
const MONEY = `import type { Money } from '@marketplace/toolkit/money';`;

export const COMPANY_STOCK_RULES = {
  document: {
    exports: [
      'documentEndsSoon',
      'documentProblem',
      'isDocumentConfirmedBy',
      'mayDocumentBeDeleted',
      'mayReadDocument',
    ],
    code: `
const DAY = 86_400_000;

/** In force, but not for long. */
export function documentEndsSoon(
  { status, endsAt }: Pick<Document, 'status' | 'endsAt'>,
  now = new Date(),
  days = 60,
): boolean {
  if (status !== 'final' || !endsAt) return false;
  const left = Date.parse(endsAt) - now.getTime();
  return left >= 0 && left <= days * DAY;
}

/** Whether this person said that they read it. */
export function isDocumentConfirmedBy({ confirmedByIds }: Pick<Document, 'confirmedByIds'>, userId: string): boolean {
  return confirmedByIds.includes(userId);
}

/** What may be shown to people who have nothing to do with us. */
const PUBLIC_KINDS: readonly Document['kind'][] = ['report', 'certificate'];

/** Who wants to read something: nothing at all about them is a visitor without an account. */
export interface DocumentReader {
  readonly userId?: string;
  /** They work for the company, not only buy from it. */
  readonly worksHere?: boolean;
}

/**
 * Whether it was shared with them. Outside of the company only what is final
 * counts, and only reports and certificates, whatever else it says.
 */
export function mayReadDocument(
  { kind, status, visibility = 'certain', ownerId, readerIds = [] }: Pick<Document, 'kind' | 'status' | 'visibility' | 'ownerId' | 'readerIds'>,
  { userId, worksHere = false }: DocumentReader = {},
): boolean {
  if (userId && (ownerId === userId || readerIds.includes(userId))) return true;
  if (status !== 'final' || visibility === 'certain') return false;
  if (worksHere) return true;
  if (visibility === 'company' || !PUBLIC_KINDS.includes(kind)) return false;
  return visibility === 'everyone' || Boolean(userId);
}

/** Only when it no longer has to be kept. */
export function mayDocumentBeDeleted(
  { status, keepUntil }: Pick<Document, 'status' | 'keepUntil'>,
  now = new Date(),
): boolean {
  return status === 'archived' && (!keepUntil || Date.parse(keepUntil) <= now.getTime());
}

/** Why it can't be like this. */
export function documentProblem(after: Document, before?: Document, now = new Date()): string | undefined {
  const { kind, status, visibility = 'certain', text, fileName, startsAt, endsAt } = after;
  if (startsAt && endsAt && Date.parse(endsAt) < Date.parse(startsAt)) return 'It can’t end before it starts';
  if (status === 'final' && !text && !fileName) return 'There is nothing in it yet';
  if (['everyone', 'signed-in'].includes(visibility) && !PUBLIC_KINDS.includes(kind)) {
    return 'Only reports and certificates can be seen outside the company';
  }
  if (status === 'deleted' && before && before.status !== 'deleted' && !mayDocumentBeDeleted(before, now)) {
    return 'This has to be kept for longer';
  }
  return undefined;
}`,
    tests: `
  it('has to be kept for as long as it says', () => {
    const archived = create({ status: 'archived', keepUntil: '2026-04-01T00:00:00Z' });
    const deleted = { ...archived, status: 'deleted' as const };

    expect(documentProblem(deleted, archived, new Date('2026-03-09T12:00:00Z'))).toBe('This has to be kept for longer');
    expect(documentProblem(deleted, archived, new Date('2026-04-02T12:00:00Z'))).toBeUndefined();
  });

  it('is only final with something in it', () => {
    expect(documentProblem(create({ status: 'final' }))).toBe('There is nothing in it yet');
    expect(documentProblem(create({ status: 'final', fileName: 'tax.pdf' }))).toBeUndefined();
  });

  it('warns before it ends', () => {
    const contract = create({ status: 'final', endsAt: '2026-04-01T00:00:00Z' });

    expect(documentEndsSoon(contract, new Date('2026-03-09T12:00:00Z'))).toBe(true);
    expect(documentEndsSoon(contract, new Date('2025-12-09T12:00:00Z'))).toBe(false);
    expect(documentProblem(create({ startsAt: '2026-04-02T00:00:00Z', endsAt: '2026-04-01T00:00:00Z' }))).toBe('It can’t end before it starts');
  });

  it('is read by those it was shared with', () => {
    const report = create({ kind: 'report', status: 'final', visibility: 'everyone', ownerId: 'demo:3', readerIds: [] });
    const somebody = { userId: 'demo:9' };
    const colleague = { userId: 'demo:27', worksHere: true };

    expect(mayReadDocument(report)).toBe(true);
    expect(mayReadDocument({ ...report, status: 'draft' }, colleague)).toBe(false);
    expect(mayReadDocument({ ...report, visibility: 'signed-in' })).toBe(false);
    expect(mayReadDocument({ ...report, visibility: 'signed-in' }, somebody)).toBe(true);
    expect(mayReadDocument({ ...report, visibility: 'company' }, somebody)).toBe(false);
    expect(mayReadDocument({ ...report, visibility: 'company' }, colleague)).toBe(true);
    expect(mayReadDocument({ ...report, visibility: 'certain' }, colleague)).toBe(false);
    expect(mayReadDocument({ ...report, visibility: 'certain', readerIds: ['demo:9'] }, somebody)).toBe(true);
    expect(mayReadDocument({ ...report, visibility: 'certain', status: 'draft' }, { userId: 'demo:3' })).toBe(true);
  });

  it('never shows a contract outside the company', () => {
    const contract = create({ kind: 'contract', status: 'final', fileName: 'rent.pdf', visibility: 'everyone', ownerId: 'demo:3', readerIds: [] });

    expect(documentProblem(contract)).toBe('Only reports and certificates can be seen outside the company');
    expect(mayReadDocument(contract)).toBe(false);
    expect(mayReadDocument(contract, { userId: 'demo:9' })).toBe(false);
    expect(documentProblem({ ...contract, visibility: 'company' })).toBeUndefined();
  });

  it('remembers who read it', () => {
    expect(isDocumentConfirmedBy(create({ confirmedByIds: ['demo:3'] }), 'demo:3')).toBe(true);
    expect(isDocumentConfirmedBy(create({ confirmedByIds: [] }), 'demo:3')).toBe(false);
  });`,
  },

  company: {
    exports: ['companyProblem', 'mayActForCompany'],
    code: `
/** Whether somebody speaks for them, as long as we have something to do with them. */
export function mayActForCompany({ memberIds, status }: Pick<Company, 'memberIds' | 'status'>, userId: string): boolean {
  return status !== 'ended' && memberIds.includes(userId);
}

/** Why it can't be like this. */
export function companyProblem({ contactId, memberIds, status }: Pick<Company, 'contactId' | 'memberIds' | 'status'>): string | undefined {
  if (new Set(memberIds).size < memberIds.length) return 'Somebody is in there twice';
  if (status === 'active' && !memberIds.includes(contactId)) return 'The contact has to be one of their people';
  return undefined;
}`,
    tests: `
  it('is spoken for by its own people', () => {
    const company = create({ status: 'active', memberIds: ['demo:1', 'demo:4'] });

    expect(mayActForCompany(company, 'demo:4')).toBe(true);
    expect(mayActForCompany(company, 'demo:5')).toBe(false);
    expect(mayActForCompany({ ...company, status: 'ended' }, 'demo:4')).toBe(false);
  });

  it('has a contact we can reach', () => {
    const company = create({ status: 'active', contactId: 'demo:1', memberIds: ['demo:4'] });

    expect(companyProblem(company)).toBe('The contact has to be one of their people');
    expect(companyProblem({ ...company, status: 'prospect' })).toBeUndefined();
    expect(companyProblem({ ...company, memberIds: ['demo:1', 'demo:1'] })).toBe('Somebody is in there twice');
  });`,
  },

  supplier: {
    imports: MONEY,
    exports: ['canOrderFrom', 'supplierProblem', 'supplierScore'],
    code: `
/** From 0 to 100. Late goods are bad, faulty ones are worse. */
export function supplierScore({ onTime, faulty }: Pick<Supplier, 'onTime' | 'faulty'>): number {
  return Math.max(0, Math.round(onTime - faulty * 4));
}

/** Whether they would take an order of this size. */
export function canOrderFrom({ status, minimumOrder }: Pick<Supplier, 'status' | 'minimumOrder'>, total: Money): boolean {
  return status === 'approved' && total.amount >= minimumOrder.amount;
}

/** Why it can't be like this. */
export function supplierProblem({ minimumOrder, deliveryDays, paymentDays, goods, status }: Supplier): string | undefined {
  if (minimumOrder.amount < 0) return 'A price can’t be below zero';
  if (deliveryDays < 0 || paymentDays < 0) return 'Days can’t be below zero';
  if (status === 'approved' && !goods.length) return 'Say what they sell first';
  return undefined;
}`,
    tests: `
  it('counts faulty goods more than late ones', () => {
    expect(supplierScore({ onTime: 95, faulty: 0 })).toBe(95);
    expect(supplierScore({ onTime: 95, faulty: 5 })).toBe(75);
  });

  it('only takes orders once approved, and not too small ones', () => {
    const supplier = create({ status: 'approved', minimumOrder: { amount: 100, currency: 'EUR' } });

    expect(canOrderFrom(supplier, { amount: 100, currency: 'EUR' })).toBe(true);
    expect(canOrderFrom(supplier, { amount: 99, currency: 'EUR' })).toBe(false);
    expect(canOrderFrom({ ...supplier, status: 'paused' }, { amount: 100, currency: 'EUR' })).toBe(false);
  });

  it('is approved for something', () => {
    expect(supplierProblem(create({ status: 'approved', goods: [] }))).toBe('Say what they sell first');
    expect(supplierProblem(create({ status: 'approved' }))).toBeUndefined();
  });`,
  },

  'storage-place': {
    exports: ['canStore', 'freeSpace', 'storagePlaceProblem'],
    code: `
/** How many more things fit in. */
export function freeSpace({ capacity, used }: Pick<StoragePlace, 'capacity' | 'used'>): number {
  return Math.max(0, capacity - used);
}

export function canStore(place: Pick<StoragePlace, 'capacity' | 'used' | 'status'>, quantity: number): boolean {
  return place.status === 'open' && quantity <= freeSpace(place);
}

/** Why it can't be like this. */
export function storagePlaceProblem({ capacity, used, status, note }: StoragePlace): string | undefined {
  if (used < 0) return 'There can’t be less than nothing in it';
  if (used > capacity) return 'That doesn’t fit in';
  if (status === 'closed' && used > 0) return 'There is still something in it';
  if (status === 'blocked' && !note?.trim()) return 'Say why it is blocked';
  return undefined;
}`,
    tests: `
  it('takes what fits, while it is in use', () => {
    const place = create({ capacity: 10, used: 7 });

    expect(freeSpace(place)).toBe(3);
    expect(canStore(place, 3)).toBe(true);
    expect(canStore(place, 4)).toBe(false);
    expect(canStore({ ...place, status: 'blocked' }, 1)).toBe(false);
  });

  it('can’t hold more than fits, and closes only when it is empty', () => {
    expect(storagePlaceProblem(create({ capacity: 10, used: 11 }))).toBe('That doesn’t fit in');
    expect(storagePlaceProblem(create({ capacity: 10, used: 1, status: 'closed' }))).toBe('There is still something in it');
    expect(storagePlaceProblem(create({ capacity: 10, used: 0, status: 'closed' }))).toBeUndefined();
    expect(storagePlaceProblem(create({ capacity: 10, used: 0, status: 'blocked' }))).toBe('Say why it is blocked');
  });`,
  },

  'stock-item': {
    imports: MONEY,
    exports: [
      'availableQuantity',
      'isRunningLow',
      'quantityToReorder',
      'stockItemProblem',
      'stockValue',
    ],
    code: `
/** What somebody could still buy. Nothing while it is checked or blocked. */
export function availableQuantity({
  status,
  quantity,
  reserved,
}: Pick<StockItem, 'status' | 'quantity' | 'reserved'>): number {
  return status === 'available' ? Math.max(0, quantity - reserved) : 0;
}

/** Goods on their way count: nobody wants to order them twice. */
export function isRunningLow(stock: StockItem): boolean {
  return stock.status !== 'written-off' && availableQuantity(stock) + stock.onOrder <= stock.reorderAt;
}

/** So many fill it up again. */
export function quantityToReorder(stock: StockItem): number {
  return isRunningLow(stock) ? Math.max(0, stock.reorderTo - availableQuantity(stock) - stock.onOrder) : 0;
}

export function stockValue({ quantity, unitCost }: Pick<StockItem, 'quantity' | 'unitCost'>): Money {
  return { ...unitCost, amount: Math.round(quantity * unitCost.amount * 100) / 100 };
}

/** Why it can't be like this. */
export function stockItemProblem({ quantity, reserved, reorderAt, reorderTo, status }: StockItem): string | undefined {
  if (!Number.isInteger(quantity)) return 'Only whole things can be in stock';
  if (quantity < 0) return 'There can’t be less than nothing in stock';
  if (reserved > quantity) return 'More is promised than there is';
  if (reorderTo < reorderAt) return 'Fill it up to more than where you reorder';
  if (status === 'written-off' && quantity > 0) return 'Take it out of the stock first';
  return undefined;
}`,
    tests: `
  const stock = { status: 'available', quantity: 10, reserved: 4, onOrder: 0, reorderAt: 5, reorderTo: 30 } as const;

  it('can’t go below zero, or below what is promised', () => {
    expect(stockItemProblem(create({ ...stock, quantity: -1 }))).toBe('There can’t be less than nothing in stock');
    expect(stockItemProblem(create({ ...stock, quantity: 3 }))).toBe('More is promised than there is');
    expect(stockItemProblem(create({ ...stock, quantity: 4.5 }))).toBe('Only whole things can be in stock');
    expect(stockItemProblem(create(stock))).toBeUndefined();
  });

  it('is written off only when nothing is left', () => {
    expect(stockItemProblem(create({ ...stock, status: 'written-off' }))).toBe('Take it out of the stock first');
  });

  it('is reordered when it runs low and nothing is on its way', () => {
    expect(isRunningLow(create(stock))).toBe(false);
    expect(quantityToReorder(create({ ...stock, quantity: 8 }))).toBe(26);
    expect(quantityToReorder(create({ ...stock, quantity: 8, onOrder: 20 }))).toBe(0);
  });

  it('can’t be bought while somebody checks it', () => {
    expect(availableQuantity(stock)).toBe(6);
    expect(availableQuantity({ ...stock, status: 'checking' })).toBe(0);
  });

  it('is worth what it cost', () => {
    expect(stockValue(create({ quantity: 3, unitCost: { amount: 1.15, currency: 'EUR' } }))).toEqual({ amount: 3.45, currency: 'EUR' });
  });`,
  },

  'purchase-order': {
    imports: MONEY,
    types: ['PurchaseOrderLine'],
    exports: [
      'isPurchaseOrderLate',
      'openQuantity',
      'purchaseOrderNeedsApproval',
      'purchaseOrderProblem',
      'purchaseOrderTotal',
    ],
    code: `
/** From here on a second person has to agree. */
const APPROVAL_FROM = 1_000;

type Line = Pick<PurchaseOrderLine, 'quantity' | 'price'>;

export function purchaseOrderTotal(lines: readonly Line[], currency: string): Money {
  const sum = lines.reduce((all, { quantity, price }) => all + quantity * price.amount, 0);
  return { amount: Math.round(sum * 100) / 100, currency };
}

export function purchaseOrderNeedsApproval({ total }: Pick<PurchaseOrder, 'total'>): boolean {
  return total.amount >= APPROVAL_FROM;
}

/** What hasn't arrived yet. */
export function openQuantity({ lines }: Pick<PurchaseOrder, 'lines'>): number {
  return lines.reduce((all, { quantity, received }) => all + quantity - received, 0);
}

export function isPurchaseOrderLate({ status, expectedAt }: PurchaseOrder, now = new Date()): boolean {
  return ['ordered', 'partly-received'].includes(status) && Date.parse(expectedAt) < now.getTime();
}

const goodsOf = ({ lines }: PurchaseOrder) =>
  JSON.stringify(lines.map(({ itemId, quantity, price }) => [itemId, quantity, price.amount]));

/** Why it can't be like this. */
export function purchaseOrderProblem(after: PurchaseOrder, before?: PurchaseOrder): string | undefined {
  const { status, lines, orderedById, approvedById } = after;
  if (!lines.length) return 'There is nothing to order yet';
  if (lines.some(({ quantity }) => !Number.isInteger(quantity) || quantity < 1)) return 'Order at least one of each';
  if (lines.some(({ received }) => received < 0)) return 'Less than nothing can’t arrive';
  if (lines.some(({ received, quantity }) => received > quantity)) return 'More arrived than was ordered';
  if (before && !['draft', 'waiting'].includes(before.status) && goodsOf(before) !== goodsOf(after)) {
    return 'The goods can’t change once it is approved';
  }
  if (approvedById === orderedById) return 'Somebody else has to approve it';
  const isAgreed = !['draft', 'waiting', 'cancelled'].includes(status);
  if (isAgreed && purchaseOrderNeedsApproval(after) && !approvedById) return 'Somebody has to approve this first';
  if (status === 'received' && openQuantity(after) > 0) return 'Not everything is here yet';
  if (status === 'partly-received' && openQuantity(after) === 0) return 'Everything is here already';
  return undefined;
}`,
    tests: `
  const line = { itemId: 'demo:1', itemName: 'Lamp', quantity: 10, received: 0, price: { amount: 120, currency: 'EUR' } };
  const large = create({ lines: [line], total: { amount: 1200, currency: 'EUR' }, orderedById: 'demo:3' });

  it('adds up', () => {
    expect(purchaseOrderTotal([line, { ...line, quantity: 1 }], 'EUR')).toEqual({ amount: 1320, currency: 'EUR' });
  });

  it('needs a second person when it is large', () => {
    expect(purchaseOrderProblem({ ...large, status: 'approved' })).toBe('Somebody has to approve this first');
    expect(purchaseOrderProblem({ ...large, status: 'approved', approvedById: 'demo:3' })).toBe('Somebody else has to approve it');
    expect(purchaseOrderProblem({ ...large, status: 'approved', approvedById: 'demo:27' })).toBeUndefined();
  });

  it('keeps its goods once it is approved', () => {
    const approved = { ...large, status: 'approved' as const, approvedById: 'demo:27' };
    const more = { ...approved, lines: [{ ...line, quantity: 11 }] };

    expect(purchaseOrderProblem(more, approved)).toBe('The goods can’t change once it is approved');
    expect(purchaseOrderProblem(more, { ...approved, status: 'waiting' })).toBeUndefined();
  });

  it('is received once everything is here, and never more than that', () => {
    const received = { ...large, status: 'received' as const, approvedById: 'demo:27' };

    expect(openQuantity(received)).toBe(10);
    expect(purchaseOrderProblem(received)).toBe('Not everything is here yet');
    expect(purchaseOrderProblem({ ...received, lines: [{ ...line, received: 10 }] })).toBeUndefined();
    expect(purchaseOrderProblem({ ...received, lines: [{ ...line, received: 11 }] })).toBe('More arrived than was ordered');
  });

  it('is late while we wait for it', () => {
    const later = new Date('2026-03-10T12:00:00Z');

    expect(isPurchaseOrderLate(create({ status: 'ordered' }), later)).toBe(true);
    expect(isPurchaseOrderLate(create({ status: 'received' }), later)).toBe(false);
  });`,
  },

  'supplier-price': {
    imports: MONEY,
    exports: [
      'bestSupplierPrice',
      'isSupplierPriceValid',
      'supplierPriceProblem',
    ],
    code: `
/** Agreed, and not run out. */
export function isSupplierPriceValid(
  { status, validUntil }: Pick<SupplierPrice, 'status' | 'validUntil'>,
  now = new Date(),
): boolean {
  return status === 'agreed' && (!validUntil || Date.parse(validUntil) >= now.getTime());
}

/** The cheapest that can be had for this many. */
export function bestSupplierPrice(
  prices: readonly SupplierPrice[],
  quantity: number,
  now = new Date(),
): SupplierPrice | undefined {
  return prices
    .filter((one) => isSupplierPriceValid(one, now) && quantity >= one.minimumQuantity)
    .sort((one, other) => one.price.amount - other.price.amount)[0];
}

/** Why it can't be like this. */
export function supplierPriceProblem({ price, minimumQuantity, deliveryDays, status }: SupplierPrice): string | undefined {
  if (price.amount < 0) return 'A price can’t be below zero';
  if (minimumQuantity < 1) return 'Order at least one of each';
  if (deliveryDays < 0) return 'Days can’t be below zero';
  if (status === 'agreed' && !price.amount) return 'Say what it costs first';
  return undefined;
}`,
    tests: `
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('picks the cheapest for that many', () => {
    const prices = [
      create({ id: 'demo:1', status: 'agreed', price: euros(10), minimumQuantity: 1, validUntil: undefined }),
      create({ id: 'demo:2', status: 'agreed', price: euros(8), minimumQuantity: 50, validUntil: undefined }),
    ];

    expect(bestSupplierPrice(prices, 10)?.id).toBe('demo:1');
    expect(bestSupplierPrice(prices, 60)?.id).toBe('demo:2');
  });

  it('runs out', () => {
    const price = create({ status: 'agreed', validUntil: '2026-03-01T00:00:00Z' });

    expect(isSupplierPriceValid(price, new Date('2026-02-01T00:00:00Z'))).toBe(true);
    expect(isSupplierPriceValid(price, new Date('2026-04-01T00:00:00Z'))).toBe(false);
    expect(supplierPriceProblem({ ...price, price: euros(0) })).toBe('Say what it costs first');
  });`,
  },

  'stock-movement': {
    exports: ['stockChangeOf', 'stockMovementProblem'],
    code: `
/** What it does to what is in stock. A count says how much is missing or too much. */
export function stockChangeOf({ kind, quantity, status }: Pick<StockMovement, 'kind' | 'quantity' | 'status'>): number {
  if (status !== 'done' || kind === 'moved') return 0;
  return kind === 'sold' || kind === 'written-off' ? -quantity : quantity;
}

/** Why it can't be like this. */
export function stockMovementProblem({ kind, quantity, fromPlaceId, toPlaceId, reason }: StockMovement): string | undefined {
  if (!Number.isInteger(quantity)) return 'Only whole things can be in stock';
  if (kind !== 'counted' && quantity < 1) return 'Move at least one';
  if (kind === 'moved' && (!fromPlaceId || !toPlaceId)) return 'Say from where to where';
  if (kind === 'moved' && fromPlaceId === toPlaceId) return 'It is there already';
  if (kind === 'written-off' && !reason?.trim()) return 'Say why it is written off';
  return undefined;
}`,
    tests: `
  it('adds what comes in and takes what goes out', () => {
    const done = { status: 'done', quantity: 3 } as const;

    expect(stockChangeOf({ ...done, kind: 'received' })).toBe(3);
    expect(stockChangeOf({ ...done, kind: 'sold' })).toBe(-3);
    expect(stockChangeOf({ ...done, kind: 'moved' })).toBe(0);
    expect(stockChangeOf({ ...done, kind: 'sold', status: 'planned' })).toBe(0);
  });

  it('needs both places to move something', () => {
    const move = create({ kind: 'moved', quantity: 1, fromPlaceId: 'demo:1', toPlaceId: undefined });

    expect(stockMovementProblem(move)).toBe('Say from where to where');
    expect(stockMovementProblem({ ...move, toPlaceId: 'demo:1' })).toBe('It is there already');
    expect(stockMovementProblem({ ...move, toPlaceId: 'demo:2' })).toBeUndefined();
  });`,
  },

  requisition: {
    imports: MONEY,
    exports: [
      'requisitionNeedsApproval',
      'requisitionProblem',
      'requisitionTotal',
    ],
    code: `
/** From here on somebody else has to agree. */
const APPROVAL_FROM = 500;

export function requisitionTotal({ quantity, unitPrice }: Pick<Requisition, 'quantity' | 'unitPrice'>): Money {
  return { ...unitPrice, amount: Math.round(quantity * unitPrice.amount * 100) / 100 };
}

export function requisitionNeedsApproval(requisition: Pick<Requisition, 'quantity' | 'unitPrice'>): boolean {
  return requisitionTotal(requisition).amount >= APPROVAL_FROM;
}

/** Why it can't be like this. */
export function requisitionProblem(requisition: Requisition): string | undefined {
  const { status, quantity, unitPrice, requesterId, approverId, answer } = requisition;
  if (!Number.isInteger(quantity) || quantity < 1) return 'Order at least one of each';
  if (unitPrice.amount < 0) return 'A price can’t be below zero';
  if (approverId === requesterId) return 'Somebody else has to approve it';
  const isAgreed = status === 'approved' || status === 'ordered';
  if (isAgreed && requisitionNeedsApproval(requisition) && !approverId) return 'Somebody has to approve this first';
  if (status === 'rejected' && !answer?.trim()) return 'Say why not';
  return undefined;
}`,
    tests: `
  const large = create({ quantity: 10, unitPrice: { amount: 120, currency: 'EUR' }, requesterId: 'demo:3', approverId: undefined });

  it('adds up', () => {
    expect(requisitionTotal(large)).toEqual({ amount: 1200, currency: 'EUR' });
  });

  it('needs a second person when it is large', () => {
    expect(requisitionProblem({ ...large, status: 'approved' })).toBe('Somebody has to approve this first');
    expect(requisitionProblem({ ...large, status: 'approved', approverId: 'demo:3' })).toBe('Somebody else has to approve it');
    expect(requisitionProblem({ ...large, status: 'approved', approverId: 'demo:27' })).toBeUndefined();
    expect(requisitionProblem({ ...large, status: 'rejected', answer: undefined })).toBe('Say why not');
  });`,
  },

  recall: {
    exports: ['recallProblem', 'recallProgress'],
    code: `
/** Of those sold, how many came back, from 0 to 100. */
export function recallProgress({ sold, returned }: Pick<Recall, 'sold' | 'returned'>): number {
  return sold ? Math.min(100, Math.round((returned / sold) * 100)) : 0;
}

/** Why it can't be like this. */
export function recallProblem({ status, instructions, sold, returned }: Recall): string | undefined {
  if ((sold ?? 0) < 0 || returned < 0) return 'There can’t be less than nothing';
  if (sold !== undefined && returned > sold) return 'More came back than were sold';
  if (status === 'open' && !instructions?.trim()) return 'Tell people what to do first';
  return undefined;
}`,
    tests: `
  it('counts what came back', () => {
    expect(recallProgress({ sold: 40, returned: 10 })).toBe(25);
    expect(recallProgress({ sold: 0, returned: 0 })).toBe(0);
  });

  it('only runs once people know what to do', () => {
    const recall = create({ status: 'open', sold: 10, returned: 0, instructions: undefined });

    expect(recallProblem(recall)).toBe('Tell people what to do first');
    expect(recallProblem({ ...recall, instructions: 'Bring it back.' })).toBeUndefined();
    expect(recallProblem({ ...recall, status: 'draft', returned: 11 })).toBe('More came back than were sold');
  });`,
  },

  budget: {
    imports: MONEY,
    exports: ['budgetLeft', 'budgetProblem', 'budgetUsed'],
    code: `
/** In percent. More than 100 once it is overspent. */
export function budgetUsed({ amount, spent }: Pick<Budget, 'amount' | 'spent'>): number {
  return amount.amount ? Math.round((spent.amount / amount.amount) * 100) : 0;
}

export function budgetLeft({ amount, spent }: Pick<Budget, 'amount' | 'spent'>): Money {
  return { ...amount, amount: Math.max(0, Math.round((amount.amount - spent.amount) * 100) / 100) };
}

/** Why it can't be like this. */
export function budgetProblem({ amount, warnAt, startsAt, endsAt }: Budget): string | undefined {
  if (amount.amount <= 0) return 'A budget needs money in it';
  if (warnAt < 0 || warnAt > 100) return 'Warn somewhere between 0 and 100 percent';
  if (Date.parse(endsAt) < Date.parse(startsAt)) return 'It can’t end before it starts';
  return undefined;
}`,
    tests: `
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('shows what is used and left', () => {
    expect(budgetUsed({ amount: euros(200), spent: euros(50) })).toBe(25);
    expect(budgetLeft({ amount: euros(200), spent: euros(250) })).toEqual(euros(0));
  });

  it('needs money and an end after its start', () => {
    expect(budgetProblem(create({ amount: euros(0) }))).toBe('A budget needs money in it');
    expect(budgetProblem(create({ amount: euros(10), warnAt: 80, startsAt: '2026-04-02T00:00:00Z', endsAt: '2026-04-01T00:00:00Z' }))).toBe('It can’t end before it starts');
  });`,
  },
};
