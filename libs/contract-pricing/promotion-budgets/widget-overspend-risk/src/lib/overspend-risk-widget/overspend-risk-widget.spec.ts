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
import { OverspendRiskWidget } from '../overspend-risk-widget/overspend-risk-widget';

describe(OverspendRiskWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOverspendRisk({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(budgetMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOverspendRisk({ label: 'In a tab' });

    await screen.findAllByText(budgetMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'At risk of overspending' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOverspendRisk({
      seed: { budgets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No budget is at risk');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOverspendRisk({ seed: { budgets: [] } });

    const words = await screen.findByText('No budget is at risk');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOverspendRisk({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOverspendRisk();

    expect(
      (await screen.findAllByText(budgetMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountOverspendRisk({
    seed = {
      budgets: budgetMother.list(4, {
        status: 'active',
        spent: { amount: 700, currency: 'EUR' },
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
    TestBed.createComponent(OverspendRiskWidget);
    return repository;
  }
});
