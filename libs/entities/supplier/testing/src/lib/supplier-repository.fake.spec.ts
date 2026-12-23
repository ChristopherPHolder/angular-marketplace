import { TestBed } from '@angular/core/testing';
import { SupplierRepository } from '@marketplace/entities/supplier/data-access';
import { readSupplier } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
} from './supplier-repository.fake';
import { supplierMother } from './supplier.mother';

describe(SupplierRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createSupplierRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createSupplierRepositoryFake();

    const created = await repository.create(supplierMother.build());

    expect(fake.getSuppliers()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createSupplierRepositoryFake();
    fake.setSuppliers([supplierMother.build({ status: 'proposed' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'approved' }),
    ).toMatchObject({ status: 'approved' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createSupplierRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createSupplierRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('supplierMother', () => {
  it('makes complete ones that all differ', () => {
    const all = supplierMother.list(12);

    expect(all.map(readSupplier)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createSupplierRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideSupplierRepositoryFake()],
  });
  const fake = TestBed.inject(SupplierRepositoryFake);
  fake.setSuppliers(supplierMother.list(5));
  return { fake, repository: TestBed.inject(SupplierRepository) };
}
