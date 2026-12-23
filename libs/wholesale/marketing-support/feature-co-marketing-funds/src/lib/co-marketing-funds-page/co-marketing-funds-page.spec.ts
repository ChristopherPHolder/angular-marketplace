import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { budgetTitle } from '@marketplace/entities/budget/model';
import {
  BudgetRepositoryFake,
  budgetMother,
} from '@marketplace/entities/budget/testing';
import {
  MarketingSupportSeed,
  provideMarketingSupportFakes,
} from '@marketplace/wholesale/marketing-support/testing';
import { CoMarketingFundsPage } from '../co-marketing-funds-page/co-marketing-funds-page';

describe(CoMarketingFundsPage, () => {
  it('shows what there is', async () => {
    const budgets = budgetMother.list(3, {});
    await openPage({ budgets });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Co-marketing funds',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(budgetTitle(budgets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      budgets: [
        budgetMother.build({ id: 'demo:1', title: 'Lantern' }),
        budgetMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ budgets: budgetMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const budgets = budgetMother.list(1, {});
    await openPage({ budgets }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(BudgetRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(budgetTitle(budgets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ budgets: budgetMother.list(2, { status: 'planned' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(BudgetRepositoryFake)
          .getBudgets()
          .map(({ status }) => status),
      )
      .toEqual(['active', 'active']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = budgetMother.list(2);
    await openPage(
      {
        budgets: [
          { ...first, status: 'planned' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(budgetTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(budgetTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: MarketingSupportSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketingSupportFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: CoMarketingFundsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BudgetRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
