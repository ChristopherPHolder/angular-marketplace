import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { providePlanRepositoryFake } from '@marketplace/entities/plan/testing';
import {
  PriceListRepositoryFake,
  priceListMother,
  providePriceListRepositoryFake,
} from '@marketplace/entities/price-list/testing';
import { MarkdownsStore } from './markdowns-store';

describe(MarkdownsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, priceListFake } = createStore();
    priceListFake.setPriceLists(priceListMother.list(3));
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
      store.steps(priceListMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(store.steps(priceListMother.build({ status: 'expired' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, priceListFake } = createStore();
    const priceList = priceListMother.build({ status: 'draft' });
    priceListFake.setPriceLists([priceList]);

    await expect(store.move(priceList, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(priceListFake.getPriceLists()).toMatchObject([{ status: 'active' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'approve-a-markdown',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'planning/markdowns/approve-a-markdown',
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
        providePriceListRepositoryFake(),
        providePlanRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MarkdownsStore),
      api: TestBed.inject(ApiClientFake),
      priceListFake: TestBed.inject(PriceListRepositoryFake),
    };
  }
});
