import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReleasesSeed,
  provideReleasesFakes,
} from '@marketplace/platform/releases/testing';
import { ReleaseNoticeWidget } from '../release-notice-widget/release-notice-widget';

describe(ReleaseNoticeWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountReleaseNotice();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'A new version of the platform is out. See what changed.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountReleaseNotice();

    const link = await screen.findByRole('link', { name: 'Read what changed' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/platform/releases');
  });

  it('says what matters', async () => {
    mountReleaseNotice();

    expect(
      (
        await screen.findAllByText(
          'A new version of the platform is out. See what changed.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountReleaseNotice({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ReleasesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReleasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ReleaseNoticeWidget);
  }
});
