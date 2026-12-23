import { TestBed } from '@angular/core/testing';
import { ItemRepository } from '@marketplace/entities/item/data-access';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { ItemsStore } from '@marketplace/product-data/items/data-access';
import { provideItemsFakes } from './provide-items-fakes';

describe(provideItemsFakes, () => {
  it('starts with a few items', async () => {
    TestBed.configureTestingModule({ providers: [provideItemsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ItemsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideItemsFakes({ items: [itemMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ItemRepositoryFake).getItems()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideItemsFakes()] });
    TestBed.inject(ItemRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ItemRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
