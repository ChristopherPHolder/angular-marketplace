import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReservesSeed,
  provideReservesFakes,
} from '@marketplace/insurance/reserves/testing';
import { ShortfallRiskWidget } from '../shortfall-risk-widget/shortfall-risk-widget';

describe(ShortfallRiskWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountShortfallRisk();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Open claims are growing. Check that the reserves are enough.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountShortfallRisk();

    const link = await screen.findByRole('link', { name: 'Review reserves' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/insurance/reserves');
  });

  it('says what matters', async () => {
    mountShortfallRisk();

    expect(
      (
        await screen.findAllByText(
          'Open claims are growing. Check that the reserves are enough.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountShortfallRisk({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ReservesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReservesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ShortfallRiskWidget);
  }
});
