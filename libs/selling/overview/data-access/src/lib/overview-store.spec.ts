import { TestBed } from '@angular/core/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { provideOverviewFakes } from '@marketplace/selling/overview/testing';
import { OverviewStore } from './overview-store';

describe(OverviewStore, () => {
  it('counts what waits in every domain', async () => {
    const tasks = askFor({
      orders: [
        orderMother.build({ id: 'demo:1', status: 'paid' }),
        orderMother.build({ id: 'demo:2', status: 'shipped' }),
      ],
      listings: [listingMother.build({ id: 'demo:3', status: 'draft' })],
    });

    await expect.poll(tasks).toMatchObject([
      { kind: 'pack', count: 1 },
      { kind: 'draft', count: 1 },
    ]);
  });

  it('has nothing to do when nothing waits', async () => {
    const tasks = askFor({});

    await expect.poll(tasks).toEqual([]);
  });

  function askFor(seed: Parameters<typeof provideOverviewFakes>[0]) {
    TestBed.configureTestingModule({
      providers: [provideOverviewFakes({ orders: [], listings: [], ...seed })],
    });
    return TestBed.runInInjectionContext(() =>
      TestBed.inject(OverviewStore).tasks(),
    );
  }
});
