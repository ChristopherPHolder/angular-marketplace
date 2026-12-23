import { TestBed } from '@angular/core/testing';
import { BusinessRuleRepository } from '@marketplace/entities/business-rule/data-access';
import { readBusinessRule } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleRepositoryFake,
  provideBusinessRuleRepositoryFake,
} from './business-rule-repository.fake';
import { businessRuleMother } from './business-rule.mother';

describe(BusinessRuleRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createBusinessRuleRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createBusinessRuleRepositoryFake();

    const created = await repository.create(businessRuleMother.build());

    expect(fake.getBusinessRules()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createBusinessRuleRepositoryFake();
    fake.setBusinessRules([businessRuleMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'live' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'testing' }),
    ).toMatchObject({ status: 'testing' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createBusinessRuleRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createBusinessRuleRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('businessRuleMother', () => {
  it('makes complete ones that all differ', () => {
    const all = businessRuleMother.list(12);

    expect(all.map(readBusinessRule)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createBusinessRuleRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideBusinessRuleRepositoryFake()],
  });
  const fake = TestBed.inject(BusinessRuleRepositoryFake);
  fake.setBusinessRules(businessRuleMother.list(5));
  return { fake, repository: TestBed.inject(BusinessRuleRepository) };
}
