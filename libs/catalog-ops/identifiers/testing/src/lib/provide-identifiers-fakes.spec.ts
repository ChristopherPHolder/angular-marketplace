import { TestBed } from '@angular/core/testing';
import { IdentifiersStore } from '@marketplace/catalog-ops/identifiers/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ItemRepository } from '@marketplace/entities/item/data-access';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { provideIdentifiersFakes } from './provide-identifiers-fakes';

describe(provideIdentifiersFakes, () => {
  it('starts with a few items', async () => {
    TestBed.configureTestingModule({
      providers: [provideIdentifiersFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(IdentifiersStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideIdentifiersFakes({
          items: [itemMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ItemRepositoryFake).getItems()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideIdentifiersFakes()] });
    TestBed.inject(ItemRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ItemRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
