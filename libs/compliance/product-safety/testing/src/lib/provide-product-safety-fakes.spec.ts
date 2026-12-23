import { TestBed } from '@angular/core/testing';
import { ProductSafetyStore } from '@marketplace/compliance/product-safety/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ItemRepository } from '@marketplace/entities/item/data-access';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { provideProductSafetyFakes } from './provide-product-safety-fakes';

describe(provideProductSafetyFakes, () => {
  it('starts with a few items', async () => {
    TestBed.configureTestingModule({
      providers: [provideProductSafetyFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ProductSafetyStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideProductSafetyFakes({
          items: [itemMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ItemRepositoryFake).getItems()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideProductSafetyFakes()],
    });
    TestBed.inject(ItemRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ItemRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
