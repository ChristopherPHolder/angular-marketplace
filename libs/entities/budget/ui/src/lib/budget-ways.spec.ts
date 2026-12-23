import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { budgetMother } from '@marketplace/entities/budget/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { BudgetInspector } from './budget-inspector/budget-inspector';
import { BudgetWays } from './budget-ways/budget-ways';

describe('ways of looking at budgets', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = budgetMother.list(3);
    const fixture = TestBed.createComponent(BudgetWays, {
      bindings: [inputBinding('budgets', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(BudgetInspector, {
      bindings: [
        inputBinding('budget', () => budgetMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
