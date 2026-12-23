import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { promotionTitle } from '@marketplace/entities/promotion/model';
import {
  PromotionRepositoryFake,
  promotionMother,
} from '@marketplace/entities/promotion/testing';
import {
  PersonalOffersSeed,
  providePersonalOffersFakes,
} from '@marketplace/personalization/personal-offers/testing';
import { OfferRedemptionPage } from '../offer-redemption-page/offer-redemption-page';

describe(OfferRedemptionPage, () => {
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
      (
        await screen.findByRole('link', { name: /Personal offers/ })
      ).getAttribute('href'),
    ).toBe('/wheels/personalization/personal-offers');
  });

  function openPage(seed: PersonalOffersSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePersonalOffersFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PromotionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(OfferRedemptionPage);
    return fake;
  }
});
