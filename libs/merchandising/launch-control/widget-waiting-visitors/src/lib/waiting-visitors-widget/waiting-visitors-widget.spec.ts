import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LaunchControlSeed,
  provideLaunchControlFakes,
} from '@marketplace/merchandising/launch-control/testing';
import { WaitingVisitorsWidget } from '../waiting-visitors-widget/waiting-visitors-widget';

describe(WaitingVisitorsWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountWaitingVisitors();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'Set a queue before a launch that many people wait for.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountWaitingVisitors();

    const link = await screen.findByRole('link', { name: 'Set up the queue' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/merchandising/launch-control');
  });

  it('says what matters', async () => {
    mountWaitingVisitors();

    expect(
      (
        await screen.findAllByText(
          'Set a queue before a launch that many people wait for.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountWaitingVisitors({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: LaunchControlSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLaunchControlFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(WaitingVisitorsWidget);
  }
});
