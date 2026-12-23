import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { provideStockItemRepositoryFake } from '@marketplace/entities/stock-item/testing';
import { SpareSuppliesStore } from './spare-supplies-store';

describe(SpareSuppliesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, requisitionFake } = createStore();
    requisitionFake.setRequisitions(requisitionMother.list(3));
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
      store.steps(requisitionMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'cancelled', label: 'Cancel', isFinal: true });
    expect(
      store.steps(requisitionMother.build({ status: 'rejected' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, requisitionFake } = createStore();
    const requisition = requisitionMother.build({ status: 'draft' });
    requisitionFake.setRequisitions([requisition]);

    await expect(store.move(requisition, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(requisitionFake.getRequisitions()).toMatchObject([
      { status: 'cancelled' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('reorder-supplies', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'facilities/spare-supplies/reorder-supplies',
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
        provideStockItemRepositoryFake(),
        provideRequisitionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SpareSuppliesStore),
      api: TestBed.inject(ApiClientFake),
      requisitionFake: TestBed.inject(RequisitionRepositoryFake),
    };
  }
});
