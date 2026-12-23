import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AnnouncementsSeed,
  provideAnnouncementsFakes,
} from '@marketplace/communication/announcements/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { AnnouncementBarWidget } from '../announcement-bar-widget/announcement-bar-widget';

describe(AnnouncementBarWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountAnnouncementBar();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText('We have new ways to pay. Have a look.', {
          exact: false,
        }),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountAnnouncementBar();

    const link = await screen.findByRole('link', { name: 'All news' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/communication/announcements');
  });

  it('says what matters', async () => {
    mountAnnouncementBar();

    expect(
      (
        await screen.findAllByText('We have new ways to pay. Have a look.', {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountAnnouncementBar({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: AnnouncementsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAnnouncementsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(AnnouncementBarWidget);
  }
});
