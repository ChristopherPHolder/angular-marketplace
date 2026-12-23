import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  RepairRepositoryFake,
  provideRepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { FinalChecksStore } from './final-checks-store';

describe(FinalChecksStore, () => {
  it('lists again after something was removed', async () => {
    const { store, repairFake } = createStore();
    repairFake.setRepairs(repairMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(repairMother.build({ status: 'diagnosed' })),
    ).toContainEqual({ value: 'working', label: 'Start work' });
    expect(store.steps(repairMother.build({ status: 'received' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, repairFake } = createStore();
    const repair = repairMother.build({ status: 'diagnosed' });
    repairFake.setRepairs([repair]);

    await expect(store.move(repair, 'working')).resolves.toMatchObject({
      status: 'working',
    });

    expect(repairFake.getRepairs()).toMatchObject([{ status: 'working' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('final-check', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'repairs/final-checks/final-check',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideRepairRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FinalChecksStore),
      api: TestBed.inject(ApiClientFake),
      repairFake: TestBed.inject(RepairRepositoryFake),
    };
  }
});
