import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideBudgetRepositoryFake } from '@marketplace/entities/budget/testing';
import { provideCompanyRepositoryFake } from '@marketplace/entities/company/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { ApprovalsStore } from './approvals-store';

describe(ApprovalsStore, () => {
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

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/business/approvals/approval-rules';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('approval-rules'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('approval-rules', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideRequisitionRepositoryFake(),
        provideBudgetRepositoryFake(),
        provideListingRepositoryFake(),
        provideCompanyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ApprovalsStore),
      api: TestBed.inject(ApiClientFake),
      requisitionFake: TestBed.inject(RequisitionRepositoryFake),
    };
  }
});
