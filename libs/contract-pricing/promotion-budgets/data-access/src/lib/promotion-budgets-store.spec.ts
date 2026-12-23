import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  BudgetRepositoryFake,
  budgetMother,
  provideBudgetRepositoryFake,
} from '@marketplace/entities/budget/testing';
import { providePromotionRepositoryFake } from '@marketplace/entities/promotion/testing';
import { PromotionBudgetsStore } from './promotion-budgets-store';

describe(PromotionBudgetsStore, () => {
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
    expect(store.steps(budgetMother.build({ status: 'closed' }))).toEqual([]);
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'move-promotion-money',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'contract-pricing/promotion-budgets/move-promotion-money',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideBudgetRepositoryFake(),
        providePromotionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PromotionBudgetsStore),
      api: TestBed.inject(ApiClientFake),
      budgetFake: TestBed.inject(BudgetRepositoryFake),
    };
  }
});
