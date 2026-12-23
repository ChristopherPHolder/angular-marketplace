import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RedemptionsSeed,
  provideRedemptionsFakes,
} from '@marketplace/rewards/redemptions/testing';
import { UnusualActivityWidget } from '../unusual-activity-widget/unusual-activity-widget';

describe(UnusualActivityWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountUnusualActivity();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('Look at redemptions that came in unusually fast.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountUnusualActivity();

    const link = await screen.findByRole('link', { name: 'Check redemptions' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/rewards/redemptions');
  });

  it('says what matters', async () => {
    mountUnusualActivity();

    expect(
      (
        await screen.findAllByText(
          'Look at redemptions that came in unusually fast.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountUnusualActivity({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: RedemptionsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRedemptionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UnusualActivityWidget);
  }
});
