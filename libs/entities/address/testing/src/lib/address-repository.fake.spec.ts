import { TestBed } from '@angular/core/testing';
import { AddressRepository } from '@marketplace/entities/address/data-access';
import { readAddress } from '@marketplace/entities/address/model';
import {
  AddressRepositoryFake,
  provideAddressRepositoryFake,
} from './address-repository.fake';
import { addressMother } from './address.mother';

describe(AddressRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createAddressRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createAddressRepositoryFake();

    const created = await repository.create(addressMother.build());

    expect(fake.getAddresses()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('fails on request', async () => {
    const { repository, fake } = createAddressRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createAddressRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('addressMother', () => {
  it('makes complete ones that all differ', () => {
    const all = addressMother.list(12);

    expect(all.map(readAddress)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createAddressRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideAddressRepositoryFake()],
  });
  const fake = TestBed.inject(AddressRepositoryFake);
  fake.setAddresses(addressMother.list(5));
  return { fake, repository: TestBed.inject(AddressRepository) };
}
