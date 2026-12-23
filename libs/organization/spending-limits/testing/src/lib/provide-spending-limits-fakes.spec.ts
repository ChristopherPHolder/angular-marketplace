import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BudgetRepository } from '@marketplace/entities/budget/data-access';
import {
  BudgetRepositoryFake,
  budgetMother,
} from '@marketplace/entities/budget/testing';
import { SpendingLimitsStore } from '@marketplace/organization/spending-limits/data-access';
import { provideSpendingLimitsFakes } from './provide-spending-limits-fakes';

describe(provideSpendingLimitsFakes, () => {
  it('starts with a few budgets', async () => {
    TestBed.configureTestingModule({
      providers: [provideSpendingLimitsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SpendingLimitsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSpendingLimitsFakes({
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
      providers: [provideSpendingLimitsFakes()],
    });
    TestBed.inject(BudgetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BudgetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
