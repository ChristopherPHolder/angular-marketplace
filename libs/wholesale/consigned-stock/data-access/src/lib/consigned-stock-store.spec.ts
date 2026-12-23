import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCompanyRepositoryFake } from '@marketplace/entities/company/testing';
import {
  ConsignmentRepositoryFake,
  consignmentMother,
  provideConsignmentRepositoryFake,
} from '@marketplace/entities/consignment/testing';
import { ConsignedStockStore } from './consigned-stock-store';

describe(ConsignedStockStore, () => {
  it('lists again after something was removed', async () => {
    const { store, consignmentFake } = createStore();
    consignmentFake.setConsignments(consignmentMother.list(3));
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
      store.steps(consignmentMother.build({ status: 'offered' })),
    ).toContainEqual({ value: 'accepted', label: 'Accept' });
    expect(store.steps(consignmentMother.build({ status: 'sold' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, consignmentFake } = createStore();
    const consignment = consignmentMother.build({ status: 'offered' });
    consignmentFake.setConsignments([consignment]);

    await expect(store.move(consignment, 'accepted')).resolves.toMatchObject({
      status: 'accepted',
    });

    expect(consignmentFake.getConsignments()).toMatchObject([
      { status: 'accepted' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'place-consigned-stock',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'wholesale/consigned-stock/place-consigned-stock',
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
        provideConsignmentRepositoryFake(),
        provideCompanyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ConsignedStockStore),
      api: TestBed.inject(ApiClientFake),
      consignmentFake: TestBed.inject(ConsignmentRepositoryFake),
    };
  }
});
