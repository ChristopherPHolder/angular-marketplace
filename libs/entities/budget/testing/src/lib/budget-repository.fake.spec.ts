import { TestBed } from '@angular/core/testing';
import { BudgetRepository } from '@marketplace/entities/budget/data-access';
import { readBudget } from '@marketplace/entities/budget/model';
import {
  BudgetRepositoryFake,
  provideBudgetRepositoryFake,
} from './budget-repository.fake';
import { budgetMother } from './budget.mother';

describe(BudgetRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createBudgetRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createBudgetRepositoryFake();

    const created = await repository.create(budgetMother.build());

    expect(fake.getBudgets()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createBudgetRepositoryFake();
    fake.setBudgets([budgetMother.build({ status: 'planned' })]);

    await expect(
      repository.change('demo:1', { status: 'closed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createBudgetRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createBudgetRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('budgetMother', () => {
  it('makes complete ones that all differ', () => {
    const all = budgetMother.list(12);

    expect(all.map(readBudget)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createBudgetRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideBudgetRepositoryFake()],
  });
  const fake = TestBed.inject(BudgetRepositoryFake);
  fake.setBudgets(budgetMother.list(5));
  return { fake, repository: TestBed.inject(BudgetRepository) };
}
