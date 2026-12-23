import { TestBed } from '@angular/core/testing';
import { OrderListsStore } from '@marketplace/business/order-lists/data-access';
import { CollectionRepository } from '@marketplace/entities/collection/data-access';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { provideOrderListsFakes } from './provide-order-lists-fakes';

describe(provideOrderListsFakes, () => {
  it('starts with a few collections', async () => {
    TestBed.configureTestingModule({ providers: [provideOrderListsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(OrderListsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideOrderListsFakes({
          collections: [collectionMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CollectionRepositoryFake).getCollections(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideOrderListsFakes()] });
    TestBed.inject(CollectionRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CollectionRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
