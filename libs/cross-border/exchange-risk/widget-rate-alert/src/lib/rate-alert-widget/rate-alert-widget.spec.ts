import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ExchangeRiskSeed,
  provideExchangeRiskFakes,
} from '@marketplace/cross-border/exchange-risk/testing';
import { RateAlertWidget } from '../rate-alert-widget/rate-alert-widget';

describe(RateAlertWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountRateAlert();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'A currency moved more than usual. Check the open amounts.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountRateAlert();

    const link = await screen.findByRole('link', { name: 'Check exposure' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/cross-border/exchange-risk');
  });

  it('says what matters', async () => {
    mountRateAlert();

    expect(
      (
        await screen.findAllByText(
          'A currency moved more than usual. Check the open amounts.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountRateAlert({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ExchangeRiskSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideExchangeRiskFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(RateAlertWidget);
  }
});
