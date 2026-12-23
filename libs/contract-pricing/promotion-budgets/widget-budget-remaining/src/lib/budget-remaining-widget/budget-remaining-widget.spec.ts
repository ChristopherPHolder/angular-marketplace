import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PromotionBudgetsSeed,
  providePromotionBudgetsFakes,
} from '@marketplace/contract-pricing/promotion-budgets/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BudgetRepositoryFake,
  budgetMother,
} from '@marketplace/entities/budget/testing';
import { BudgetRemainingWidget } from '../budget-remaining-widget/budget-remaining-widget';

describe(BudgetRemainingWidget, () => {
  it('adds up what counts', async () => {
    mountBudgetRemaining();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('28');
  });

  it('disappears when there is nothing to show', async () => {
    mountBudgetRemaining({
      seed: { budgets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No budget is set');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBudgetRemaining({ seed: { budgets: [] } });

    const words = await screen.findByText('No budget is set');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBudgetRemaining({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBudgetRemaining({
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
    readonly seed?: PromotionBudgetsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePromotionBudgetsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BudgetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BudgetRemainingWidget);
    return repository;
  }
});
