import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { budgetTitle } from '@marketplace/entities/budget/model';
import {
  budgetMother,
  provideBudgetRepositoryFake,
  BudgetRepositoryFake,
} from '@marketplace/entities/budget/testing';
import { BudgetRecordPage } from './budget-record-page';

describe(BudgetRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = budgetMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBudgetRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(BudgetRepositoryFake).setBudgets([one]);
    TestBed.createComponent(BudgetRecordPage);

    expect(
      (await screen.findAllByText(budgetTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
