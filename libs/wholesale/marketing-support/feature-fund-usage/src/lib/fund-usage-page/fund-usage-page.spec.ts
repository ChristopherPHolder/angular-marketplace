import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { FundUsagePage } from '../fund-usage-page/fund-usage-page';

describe(FundUsagePage, () => {
  it('shows the newest', async () => {
    openPage({ budgets: [budgetMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          budgetTitle(budgetMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ budgets: budgetMother.list(3, { status: 'planned' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Planned')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ budgets: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(budgetTitle(budgetMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Co-marketing funds/ })
      ).getAttribute('href'),
    ).toBe('/wheels/wholesale/marketing-support');
  });

  function openPage(seed: MarketingSupportSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketingSupportFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(BudgetRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(FundUsagePage);
    return fake;
  }
});
