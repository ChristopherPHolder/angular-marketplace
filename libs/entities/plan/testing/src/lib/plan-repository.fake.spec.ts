import { TestBed } from '@angular/core/testing';
import { PlanRepository } from '@marketplace/entities/plan/data-access';
import { readPlan } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  providePlanRepositoryFake,
} from './plan-repository.fake';
import { planMother } from './plan.mother';

describe(PlanRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createPlanRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createPlanRepositoryFake();

    const created = await repository.create(planMother.build());

    expect(fake.getPlans()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createPlanRepositoryFake();
    fake.setPlans([planMother.build({ status: 'draft' })]);

    expect(
      await repository.change('demo:1', { status: 'offered' }),
    ).toMatchObject({ status: 'offered' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createPlanRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createPlanRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('planMother', () => {
  it('makes complete ones that all differ', () => {
    const all = planMother.list(12);

    expect(all.map(readPlan)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createPlanRepositoryFake() {
  TestBed.configureTestingModule({ providers: [providePlanRepositoryFake()] });
  const fake = TestBed.inject(PlanRepositoryFake);
  fake.setPlans(planMother.list(5));
  return { fake, repository: TestBed.inject(PlanRepository) };
}
