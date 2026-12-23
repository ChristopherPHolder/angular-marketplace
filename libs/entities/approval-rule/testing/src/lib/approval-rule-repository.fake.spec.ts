import { TestBed } from '@angular/core/testing';
import { ApprovalRuleRepository } from '@marketplace/entities/approval-rule/data-access';
import { readApprovalRule } from '@marketplace/entities/approval-rule/model';
import {
  ApprovalRuleRepositoryFake,
  provideApprovalRuleRepositoryFake,
} from './approval-rule-repository.fake';
import { approvalRuleMother } from './approval-rule.mother';

describe(ApprovalRuleRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createApprovalRuleRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createApprovalRuleRepositoryFake();

    const created = await repository.create(approvalRuleMother.build());

    expect(fake.getApprovalRules()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createApprovalRuleRepositoryFake();
    fake.setApprovalRules([approvalRuleMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createApprovalRuleRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createApprovalRuleRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('approvalRuleMother', () => {
  it('makes complete ones that all differ', () => {
    const all = approvalRuleMother.list(12);

    expect(all.map(readApprovalRule)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createApprovalRuleRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideApprovalRuleRepositoryFake()],
  });
  const fake = TestBed.inject(ApprovalRuleRepositoryFake);
  fake.setApprovalRules(approvalRuleMother.list(5));
  return { fake, repository: TestBed.inject(ApprovalRuleRepository) };
}
