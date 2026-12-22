import { topicOf } from './topics';

describe(topicOf, () => {
  it('names what is new', () => {
    expect(topic('order', { status: 'placed' })).toBe('order.placed');
    expect(topic('claim', { reason: 'not-arrived' })).toBe('claim.opened');
    expect(topic('claim', { reason: 'damaged' })).toBe('return.requested');
    expect(topic('invoice', {})).toBeUndefined();
  });

  it('names a new status, and stays quiet about other changes', () => {
    const sent = { status: 'shipped' };

    expect(topic('order', sent, { status: 'ready' })).toBe('order.shipped');
    expect(topic('order', { ...sent, note: 'x' }, sent)).toBeUndefined();
    expect(topic('listing', { status: 'live' })).toBe('listing.published');
    expect(topic('listing', { status: 'draft' })).toBeUndefined();
  });

  it('says once that something runs low', () => {
    const low = { quantity: 5, reorderAt: 5 };

    expect(topic('stock-item', low, { ...low, quantity: 6 })).toBe('stock.low');
    expect(topic('stock-item', { ...low, quantity: 4 }, low)).toBeUndefined();
  });
});

const topic = (kind: string, item: object, before?: object) =>
  topicOf({
    kind,
    item: { id: '1', ...item },
    before: before && { id: '1', ...before },
  });
