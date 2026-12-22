import { inputBinding, outputBinding } from '@angular/core';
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
import { PriceAlertOptions } from '../price-alert-options';
import { PriceAlertSettings } from '../price-alert-settings/price-alert-settings';
import { PriceAlertWidget } from '../price-alert-widget/price-alert-widget';

describe(PriceAlertWidget, () => {
  it.each(['full', 'panel'])('sends the answers as “%s”', async (design) => {
    mountPriceAlert({ design });
    await screen.findByLabelText(/^Your price/);

    await fillInForm({ 'Your price': 12, 'Email address': 'ada@example.com' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Watch the price' }),
    );

    expect(
      await screen.findByText('We are watching it for you'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('asks in a dialog where there is little room', async () => {
    mountPriceAlert({ design: 'compact' });

    await userEvent.click(
      await screen.findByRole('button', {
        name: 'Tell me when it gets cheaper',
      }),
    );

    expect(
      await screen.findByRole('dialog', {
        name: 'Tell me when it gets cheaper',
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('needs a page that is about one', async () => {
    mountPriceAlert({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountPriceAlert({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: PricingSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePricingFakes(seed),
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(PriceAlertWidget);
  }

  function mountSettings(options: Partial<PriceAlertOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<PriceAlertOptions>) => void>();
    TestBed.createComponent(PriceAlertSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
