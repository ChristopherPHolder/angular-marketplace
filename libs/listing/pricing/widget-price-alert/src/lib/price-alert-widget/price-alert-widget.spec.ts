import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PricingSeed,
  providePricingFakes,
} from '@marketplace/listing/pricing/testing';
import { PriceAlertWidget } from '../price-alert-widget/price-alert-widget';

describe(PriceAlertWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountPriceAlert();
    await screen.findByLabelText(/^Your price/);

    await fillInForm({ 'Your price': 12, 'Email address': 'ada@example.com' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Watch the price' }),
    );

    expect(
      await screen.findByText('We are watching it for you'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sends nothing before it has what it needs', async () => {
    mountPriceAlert();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Watch the price' }),
    );

    expect(
      await screen.findByLabelText(/^Your price/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('We are watching it for you')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountPriceAlert({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountPriceAlert({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: PricingSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePricingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(PriceAlertWidget);
  }
});
