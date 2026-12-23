import { TestBed } from '@angular/core/testing';
import { PromotionBudgetsStore } from '@marketplace/contract-pricing/promotion-budgets/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BudgetRepository } from '@marketplace/entities/budget/data-access';
import {
  BudgetRepositoryFake,
  budgetMother,
} from '@marketplace/entities/budget/testing';
import { providePromotionBudgetsFakes } from './provide-promotion-budgets-fakes';

describe(providePromotionBudgetsFakes, () => {
  it('starts with a few budgets', async () => {
    TestBed.configureTestingModule({
      providers: [providePromotionBudgetsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PromotionBudgetsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePromotionBudgetsFakes({
          budgets: [budgetMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(BudgetRepositoryFake).getBudgets()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [providePromotionBudgetsFakes()],
    });
    TestBed.inject(BudgetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BudgetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
