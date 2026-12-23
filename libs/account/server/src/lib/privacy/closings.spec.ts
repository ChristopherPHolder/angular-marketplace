// @vitest-environment node
import { AreaMarket } from '@marketplace/server/plugins';
import { fixedClock } from '@marketplace/toolkit/testing';
import { Closings } from './closings';

describe(Closings, () => {
  it('closes an account once nobody can come back any more', async () => {
    const { closings, clock, market, changed } = createClosings();
    closings.ask(market, 'demo:ada', {});

    clock.advance({ days: 29 });
    await closings.closeDue();
    expect(changed).toEqual([]);

    clock.advance({ days: 1 });
    await closings.closeDue();
    expect(changed).toEqual([
      ['user', 'demo:ada', { status: 'closed' }, { user: { id: 'demo:ada' } }],
    ]);
    expect(closings.of(market, 'demo:ada')).toBeUndefined();
  });

  it('keeps the first day when somebody asks twice', () => {
    const { closings, clock, market } = createClosings();
    const first = closings.ask(market, 'demo:ada', {});
    clock.advance({ days: 5 });

    expect(closings.ask(market, 'demo:ada', { reason: 'other' })).toEqual(
      first,
    );
  });

  it('keeps an account that was wanted back', async () => {
    const { closings, clock, market, changed } = createClosings();
    closings.ask(market, 'demo:ada', {});

    closings.takeBack(market, 'demo:ada');
    clock.advance({ days: 31 });
    await closings.closeDue();

    expect(changed).toEqual([]);
  });

  function createClosings() {
    const clock = fixedClock();
    const changed: unknown[] = [];
    const market = {
      people: { find: async (id: string) => ({ id }) },
      data: { change: async (...change: unknown[]) => changed.push(change) },
    } as unknown as AreaMarket;
    return { clock, market, changed, closings: new Closings(clock.now) };
  }
});
