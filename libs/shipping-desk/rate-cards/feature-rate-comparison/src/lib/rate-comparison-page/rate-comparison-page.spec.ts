import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { carrierTitle } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  carrierMother,
} from '@marketplace/entities/carrier/testing';
import {
  RateCardsSeed,
  provideRateCardsFakes,
} from '@marketplace/shipping-desk/rate-cards/testing';
import { RateComparisonPage } from '../rate-comparison-page/rate-comparison-page';

describe(RateComparisonPage, () => {
  it('shows the newest', async () => {
    openPage({ carriers: [carrierMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          carrierTitle(carrierMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ carriers: [] });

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
      (await screen.findAllByText(carrierTitle(carrierMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Rate cards/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/shipping-desk/rate-cards');
  });

  function openPage(seed: RateCardsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRateCardsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CarrierRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RateComparisonPage);
    return fake;
  }
});
