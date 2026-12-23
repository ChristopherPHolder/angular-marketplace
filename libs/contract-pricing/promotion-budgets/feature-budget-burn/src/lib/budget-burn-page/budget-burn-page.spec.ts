import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PromotionBudgetsSeed,
  providePromotionBudgetsFakes,
} from '@marketplace/contract-pricing/promotion-budgets/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  Promotion,
  promotionTitle,
} from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { BudgetBurnPage } from '../budget-burn-page/budget-burn-page';

describe(BudgetBurnPage, () => {
  it('shows the newest', async () => {
    openPage({ promotions: [promotionMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          promotionTitle(promotionMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ promotions: [] });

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
      (await screen.findAllByText(promotionTitle(promotionMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Promotion budgets/ })
      ).getAttribute('href'),
    ).toBe('/wheels/contract-pricing/promotion-budgets');
  });

  function openPage(seed: PromotionBudgetsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePromotionBudgetsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PromotionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BudgetBurnPage);
    return fake;
  }
});
