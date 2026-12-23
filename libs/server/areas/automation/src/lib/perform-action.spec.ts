import type { About } from './automation-items';
import { MadeUpWorld } from './made-up-world';
import { performAction } from './perform-action';

describe(performAction, () => {
  it('writes to the seller behind an order', async () => {
    const { world, act } = setUp();
    world.add('seller', { userId: 'milo' });
    const about = {
      kind: 'order',
      item: { id: 'o', buyerId: 'ada', sellerId: 'seller-1' },
    };
    const message = { subject: 'Hello', text: 'How is it going?' };

    await act('message.start', { to: 'seller', ...message }, about);
    await act('message.start', { to: 'customer', ...message }, about);

    expect(world.of('conversation')).toMatchObject([
      { withId: 'milo', startedById: 'noor' },
      {
        withId: 'ada',
        messages: [{ authorId: 'noor', text: 'How is it going?' }],
      },
    ]);
  });

  it('hands a task to somebody who still works here', async () => {
    const { world, act } = setUp();
    const task = { title: 'Look', kind: 'check', priority: 'low' };
    const claim = { kind: 'claim', item: { id: 'claim-1' } };

    await act('task.start', { ...task, assigneeId: 'noor' }, claim);

    const [{ aboutKind, ...started }] = world.of('task');
    expect(started).toMatchObject({ assigneeId: 'noor', kind: 'check' });
    expect(aboutKind).toBeUndefined();
    await expect(
      act('task.start', { ...task, assigneeId: 'gone' }),
    ).rejects.toThrow('isn’t here');
  });

  it('lowers a price, but never below the limit and never upwards', async () => {
    const { world, act } = setUp();
    const listing = (amount: number): About => ({
      kind: 'listing',
      item: world.add('listing', { price: { amount, currency: 'EUR' } }),
    });

    await act('listing.price', { percentage: 10, lowest: 50 }, listing(200));
    await act('listing.price', { percentage: 10, lowest: 50 }, listing(52));
    await act('listing.price', { percentage: 10, lowest: 50 }, listing(40));

    expect(world.of('listing')).toMatchObject([
      { price: { amount: 180 }, previousPrice: { amount: 200 } },
      { price: { amount: 50 } },
      { price: { amount: 40, currency: 'EUR' } },
    ]);
  });

  it('gives a voucher only one person can use', async () => {
    const { world, act } = setUp();

    const { voucher } = await act('promotion.create', {
      name: 'Thanks',
      percentage: 10,
      days: 30,
    });

    expect(voucher).toMatch(/^[A-Z2-9]{8}$/);
    expect(world.of('promotion')).toMatchObject([
      { code: voucher, limit: 1, endsAt: '2026-04-08T12:00:00.000Z' },
    ]);
  });

  it('never fills in what somebody wrote a second time', async () => {
    const { world, act } = setUp();

    await act('notification.send', {
      recipientId: 'noor',
      title: 'New',
      text: '{title} wins',
      tone: 'danger',
    });

    expect(world.told).toMatchObject([
      {
        to: 'noor',
        message: { text: '{title}: {text}', values: { text: '{title} wins' } },
      },
    ]);
    await expect(
      act('notification.send', {
        recipientId: 'gone',
        title: 'x',
        text: 'y',
        tone: 'neutral',
      }),
    ).rejects.toThrow('This person isn’t here any more');
  });

  it('knows no other actions', async () => {
    const { act } = setUp();

    await expect(act('constructor', {})).rejects.toThrow(
      'doesn’t exist any more',
    );
    await expect(act('order.change', { status: 'ready' })).rejects.toThrow(
      'nothing to change',
    );
  });
});

function setUp() {
  const world = new MadeUpWorld();
  const owner = { id: 'noor', name: 'Noor' };
  world.people.set('noor', owner);
  const act = async (name: string, settings: object, about?: About) =>
    performAction(
      {
        name,
        settings: { ...settings },
        about,
        owner,
        by: owner,
        start: async () => '',
      },
      world,
    );
  return { world, act };
}
