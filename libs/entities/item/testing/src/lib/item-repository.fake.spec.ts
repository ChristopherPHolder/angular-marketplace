import { TestBed } from '@angular/core/testing';
import { ItemRepository } from '@marketplace/entities/item/data-access';
import { readItem } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  provideItemRepositoryFake,
} from './item-repository.fake';
import { itemMother } from './item.mother';

describe(ItemRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createItemRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createItemRepositoryFake();

    const created = await repository.create(itemMother.build());

    expect(fake.getItems()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createItemRepositoryFake();
    fake.setItems([itemMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'approved' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'review' }),
    ).toMatchObject({ status: 'review' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createItemRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createItemRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('itemMother', () => {
  it('makes complete ones that all differ', () => {
    const all = itemMother.list(12);

    expect(all.map(readItem)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createItemRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideItemRepositoryFake()] });
  const fake = TestBed.inject(ItemRepositoryFake);
  fake.setItems(itemMother.list(5));
  return { fake, repository: TestBed.inject(ItemRepository) };
}
