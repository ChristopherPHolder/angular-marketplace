import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { budgetTitle } from '@marketplace/entities/budget/model';
import {
  budgetMother,
  provideBudgetRepositoryFake,
  BudgetRepositoryFake,
} from '@marketplace/entities/budget/testing';
import { BudgetsPage } from './budgets-page';

describe(BudgetsPage, () => {
  it('shows what there is', async () => {
    const one = budgetMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBudgetRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(BudgetRepositoryFake).setBudgets([one]);
    TestBed.createComponent(BudgetsPage);

    expect(
      (await screen.findAllByText(budgetTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
