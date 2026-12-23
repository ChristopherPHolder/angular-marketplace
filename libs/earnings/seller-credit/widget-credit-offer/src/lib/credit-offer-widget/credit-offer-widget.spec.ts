import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SellerCreditSeed,
  provideSellerCreditFakes,
} from '@marketplace/earnings/seller-credit/testing';
import { CreditOfferWidget } from '../credit-offer-widget/credit-offer-widget';

describe(CreditOfferWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountCreditOffer();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Get an advance now and pay it back from what you sell.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountCreditOffer();

    const link = await screen.findByRole('link', { name: 'See the offer' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/earnings/seller-credit');
  });

  it('says what matters', async () => {
    mountCreditOffer();

    expect(
      (
        await screen.findAllByText(
          'Get an advance now and pay it back from what you sell.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountCreditOffer({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SellerCreditSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSellerCreditFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(CreditOfferWidget);
  }
});
