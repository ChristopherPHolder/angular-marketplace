import { TestBed } from '@angular/core/testing';
import { BudgetRepository } from '@marketplace/entities/budget/data-access';
import {
  BudgetRepositoryFake,
  budgetMother,
} from '@marketplace/entities/budget/testing';
import { BudgetsStore } from '@marketplace/finance/budgets/data-access';
import { provideBudgetsFakes } from './provide-budgets-fakes';

describe(provideBudgetsFakes, () => {
  it('starts with a few budgets', async () => {
    TestBed.configureTestingModule({ providers: [provideBudgetsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BudgetsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBudgetsFakes({
          budgets: [budgetMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(BudgetRepositoryFake).getBudgets()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideBudgetsFakes()] });
    TestBed.inject(BudgetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BudgetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
