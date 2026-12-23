import { TestBed } from '@angular/core/testing';
import { ItemRepository } from '@marketplace/entities/item/data-access';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import { provideCommodityCodesFakes } from './provide-commodity-codes-fakes';

describe(provideCommodityCodesFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCommodityCodesFakes({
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
      providers: [provideCommodityCodesFakes()],
    });
    TestBed.inject(ItemRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ItemRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
