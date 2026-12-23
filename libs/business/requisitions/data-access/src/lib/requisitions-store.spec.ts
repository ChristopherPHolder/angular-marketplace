import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideCompanyRepositoryFake } from '@marketplace/entities/company/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { RequisitionsStore } from './requisitions-store';

describe(RequisitionsStore, () => {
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

  it('loads again when it hears something', async () => {
    const { store, requisitionFake } = createStore();
    requisitionFake.setRequisitions(requisitionMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    requisitionFake.setRequisitions(requisitionMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'requisition.approved',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideRequisitionRepositoryFake(),
        provideListingRepositoryFake(),
        provideCompanyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RequisitionsStore),
      requisitionFake: TestBed.inject(RequisitionRepositoryFake),
    };
  }
});
