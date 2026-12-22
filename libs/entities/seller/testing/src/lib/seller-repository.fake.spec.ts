import { TestBed } from '@angular/core/testing';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import { readSeller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
} from './seller-repository.fake';
import { sellerMother } from './seller.mother';

describe(SellerRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createSellerRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createSellerRepositoryFake();

    const created = await repository.create(sellerMother.build());

    expect(fake.getSellers()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createSellerRepositoryFake();
    fake.setSellers([sellerMother.build({ status: 'pending' })]);

    await expect(
      repository.change('demo:1', { status: 'away' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createSellerRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createSellerRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('sellerMother', () => {
  it('makes complete ones that all differ', () => {
    const all = sellerMother.list(12);

    expect(all.map(readSeller)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createSellerRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideSellerRepositoryFake()],
  });
  const fake = TestBed.inject(SellerRepositoryFake);
  fake.setSellers(sellerMother.list(5));
  return { fake, repository: TestBed.inject(SellerRepository) };
}
