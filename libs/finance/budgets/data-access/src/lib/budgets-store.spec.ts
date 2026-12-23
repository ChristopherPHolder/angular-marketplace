import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  BudgetRepositoryFake,
  budgetMother,
  provideBudgetRepositoryFake,
} from '@marketplace/entities/budget/testing';
import { BudgetsStore } from './budgets-store';

describe(BudgetsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, budgetFake } = createStore();
    budgetFake.setBudgets(budgetMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(budgetMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(store.steps(budgetMother.build({ status: 'archived' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, budgetFake } = createStore();
    const budget = budgetMother.build({ status: 'planned' });
    budgetFake.setBudgets([budget]);

    await expect(store.move(budget, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(budgetFake.getBudgets()).toMatchObject([{ status: 'active' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBudgetRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BudgetsStore),
      budgetFake: TestBed.inject(BudgetRepositoryFake),
    };
  }
});
