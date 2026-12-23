import { TestBed } from '@angular/core/testing';
import { PolicyRepository } from '@marketplace/entities/policy/data-access';
import { readPolicy } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  providePolicyRepositoryFake,
} from './policy-repository.fake';
import { policyMother } from './policy.mother';

describe(PolicyRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createPolicyRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createPolicyRepositoryFake();

    const created = await repository.create(policyMother.build());

    expect(fake.getPolicies()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createPolicyRepositoryFake();
    fake.setPolicies([policyMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'published' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'review' }),
    ).toMatchObject({ status: 'review' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createPolicyRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createPolicyRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('policyMother', () => {
  it('makes complete ones that all differ', () => {
    const all = policyMother.list(12);

    expect(all.map(readPolicy)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createPolicyRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [providePolicyRepositoryFake()],
  });
  const fake = TestBed.inject(PolicyRepositoryFake);
  fake.setPolicies(policyMother.list(5));
  return { fake, repository: TestBed.inject(PolicyRepository) };
}
