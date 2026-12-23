import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  IncidentsSeed,
  provideIncidentsFakes,
} from '@marketplace/platform/incidents/testing';
import { IncidentNoticeWidget } from '../incident-notice-widget/incident-notice-widget';

describe(IncidentNoticeWidget, () => {
  it('is gone once somebody closed it', async () => {
    mountIncidentNotice();

    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect
      .poll(() =>
        screen.queryByText(
          'We are looking into a problem that affects some markets.',
          { exact: false },
        ),
      )
      .toBeNull();
  });

  it('leads on', async () => {
    mountIncidentNotice();

    const link = await screen.findByRole('link', { name: 'Follow it' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/platform/incidents');
  });

  it('says what matters', async () => {
    mountIncidentNotice();

    expect(
      (
        await screen.findAllByText(
          'We are looking into a problem that affects some markets.',
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountIncidentNotice({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: IncidentsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideIncidentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(IncidentNoticeWidget);
  }
});
