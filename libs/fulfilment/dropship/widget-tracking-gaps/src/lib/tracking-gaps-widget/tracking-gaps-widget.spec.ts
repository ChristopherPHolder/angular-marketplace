import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  DropshipSeed,
  provideDropshipFakes,
} from '@marketplace/fulfilment/dropship/testing';
import { TrackingGapsWidget } from '../tracking-gaps-widget/tracking-gaps-widget';

describe(TrackingGapsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountTrackingGaps();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('Some suppliers have not sent tracking numbers.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountTrackingGaps();

    const link = await screen.findByRole('link', {
      name: 'Check dropship orders',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/fulfilment/dropship');
  });

  it('says what matters', async () => {
    mountTrackingGaps();

    expect(
      (
        await screen.findAllByText(
          'Some suppliers have not sent tracking numbers.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountTrackingGaps({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: DropshipSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDropshipFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(TrackingGapsWidget);
  }
});
