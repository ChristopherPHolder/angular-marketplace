import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  RepairRepositoryFake,
  provideRepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { IntakeStore } from './intake-store';

describe(IntakeStore, () => {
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
      store.steps(repairMother.build({ status: 'received' })),
    ).toContainEqual({ value: 'diagnosed', label: 'Mark as diagnosed' });
    expect(store.steps(repairMother.build({ status: 'ready' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, repairFake } = createStore();
    const repair = repairMother.build({ status: 'received' });
    repairFake.setRepairs([repair]);

    await expect(store.move(repair, 'diagnosed')).resolves.toMatchObject({
      status: 'diagnosed',
    });

    expect(repairFake.getRepairs()).toMatchObject([{ status: 'diagnosed' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRepairRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(IntakeStore),
      repairFake: TestBed.inject(RepairRepositoryFake),
    };
  }
});
