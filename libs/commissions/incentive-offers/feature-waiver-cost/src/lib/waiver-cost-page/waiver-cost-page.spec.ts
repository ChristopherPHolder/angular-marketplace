import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  IncentiveOffersSeed,
  provideIncentiveOffersFakes,
} from '@marketplace/commissions/incentive-offers/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { promotionTitle } from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import { WaiverCostPage } from '../waiver-cost-page/waiver-cost-page';

describe(WaiverCostPage, () => {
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

  it('counts what is in each state', async () => {
    openPage({ promotions: promotionMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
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
      (await screen.findByRole('link', { name: /Fee waivers/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/commissions/incentive-offers');
  });

  function openPage(seed: IncentiveOffersSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideIncentiveOffersFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PromotionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(WaiverCostPage);
    return fake;
  }
});
