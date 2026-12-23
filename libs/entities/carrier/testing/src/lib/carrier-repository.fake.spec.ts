import { TestBed } from '@angular/core/testing';
import { CarrierRepository } from '@marketplace/entities/carrier/data-access';
import { readCarrier } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  provideCarrierRepositoryFake,
} from './carrier-repository.fake';
import { carrierMother } from './carrier.mother';

describe(CarrierRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCarrierRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCarrierRepositoryFake();

    const created = await repository.create(carrierMother.build());

    expect(fake.getCarriers()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCarrierRepositoryFake();
    fake.setCarriers([carrierMother.build({ status: 'setup' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCarrierRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCarrierRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('carrierMother', () => {
  it('makes complete ones that all differ', () => {
    const all = carrierMother.list(12);

    expect(all.map(readCarrier)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCarrierRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCarrierRepositoryFake()],
  });
  const fake = TestBed.inject(CarrierRepositoryFake);
  fake.setCarriers(carrierMother.list(5));
  return { fake, repository: TestBed.inject(CarrierRepository) };
}
