import { TestBed } from '@angular/core/testing';
import { ContractRepository } from '@marketplace/entities/contract/data-access';
import { readContract } from '@marketplace/entities/contract/model';
import {
  ContractRepositoryFake,
  provideContractRepositoryFake,
} from './contract-repository.fake';
import { contractMother } from './contract.mother';

describe(ContractRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createContractRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createContractRepositoryFake();

    const created = await repository.create(contractMother.build());

    expect(fake.getContracts()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createContractRepositoryFake();
    fake.setContracts([contractMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'signed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'review' }),
    ).toMatchObject({ status: 'review' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createContractRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createContractRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('contractMother', () => {
  it('makes complete ones that all differ', () => {
    const all = contractMother.list(12);

    expect(all.map(readContract)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createContractRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideContractRepositoryFake()],
  });
  const fake = TestBed.inject(ContractRepositoryFake);
  fake.setContracts(contractMother.list(5));
  return { fake, repository: TestBed.inject(ContractRepository) };
}
