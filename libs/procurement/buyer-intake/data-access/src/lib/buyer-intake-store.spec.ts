import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideFormRepositoryFake } from '@marketplace/entities/form/testing';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { BuyerIntakeStore } from './buyer-intake-store';

describe(BuyerIntakeStore, () => {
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
      store.steps(requisitionMother.build({ status: 'waiting' })),
    ).toContainEqual({ value: 'approved', label: 'Approve' });
    expect(store.steps(requisitionMother.build({ status: 'draft' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, requisitionFake } = createStore();
    const requisition = requisitionMother.build({ status: 'waiting' });
    requisitionFake.setRequisitions([requisition]);

    await expect(store.move(requisition, 'approved')).resolves.toMatchObject({
      status: 'approved',
    });

    expect(requisitionFake.getRequisitions()).toMatchObject([
      { status: 'approved' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'new-intake-request',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'procurement/buyer-intake/new-intake-request',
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
        provideRequisitionRepositoryFake(),
        provideFormRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BuyerIntakeStore),
      api: TestBed.inject(ApiClientFake),
      requisitionFake: TestBed.inject(RequisitionRepositoryFake),
    };
  }
});
