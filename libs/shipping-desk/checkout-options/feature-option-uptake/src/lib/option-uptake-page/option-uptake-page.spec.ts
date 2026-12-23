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
  CheckoutOptionsSeed,
  provideCheckoutOptionsFakes,
} from '@marketplace/shipping-desk/checkout-options/testing';
import { OptionUptakePage } from '../option-uptake-page/option-uptake-page';

describe(OptionUptakePage, () => {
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
      (
        await screen.findByRole('link', { name: /Delivery options/ })
      ).getAttribute('href'),
    ).toBe('/wheels/shipping-desk/checkout-options');
  });

  function openPage(seed: CheckoutOptionsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCheckoutOptionsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CarrierRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(OptionUptakePage);
    return fake;
  }
});
