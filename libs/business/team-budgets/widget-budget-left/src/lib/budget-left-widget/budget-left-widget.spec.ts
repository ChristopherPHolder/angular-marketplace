import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  TeamBudgetsSeed,
  provideTeamBudgetsFakes,
} from '@marketplace/business/team-budgets/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BudgetRepositoryFake,
  budgetMother,
} from '@marketplace/entities/budget/testing';
import { BudgetLeftWidget } from '../budget-left-widget/budget-left-widget';

describe(BudgetLeftWidget, () => {
  it('adds up what counts', async () => {
    mountBudgetLeft();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('28');
  });

  it('disappears when there is nothing to show', async () => {
    mountBudgetLeft({ seed: { budgets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no budgets yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBudgetLeft({ seed: { budgets: [] } });

    const words = await screen.findByText('There are no budgets yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBudgetLeft({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBudgetLeft({
    seed = {
      budgets: budgetMother.list(4, {
        status: 'active',
        spent: { amount: 7, currency: 'EUR' },
        amount: { amount: 10, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TeamBudgetsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTeamBudgetsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BudgetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BudgetLeftWidget);
    return repository;
  }
});
