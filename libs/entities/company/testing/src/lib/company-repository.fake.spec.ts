import { TestBed } from '@angular/core/testing';
import { CompanyRepository } from '@marketplace/entities/company/data-access';
import { readCompany } from '@marketplace/entities/company/model';
import {
  CompanyRepositoryFake,
  provideCompanyRepositoryFake,
} from './company-repository.fake';
import { companyMother } from './company.mother';

describe(CompanyRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCompanyRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCompanyRepositoryFake();

    const created = await repository.create(companyMother.build());

    expect(fake.getCompanies()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCompanyRepositoryFake();
    fake.setCompanies([companyMother.build({ status: 'prospect' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCompanyRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCompanyRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('companyMother', () => {
  it('makes complete ones that all differ', () => {
    const all = companyMother.list(12);

    expect(all.map(readCompany)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCompanyRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCompanyRepositoryFake()],
  });
  const fake = TestBed.inject(CompanyRepositoryFake);
  fake.setCompanies(companyMother.list(5));
  return { fake, repository: TestBed.inject(CompanyRepository) };
}
