import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AbuseReportsSeed,
  provideAbuseReportsFakes,
} from '@marketplace/communication/abuse-reports/testing';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ReportButtonWidget } from '../report-button-widget/report-button-widget';

describe(ReportButtonWidget, () => {
  it('hands over what the page is about', async () => {
    mountReportButton();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Report this listing' }),
    );

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toEqual([{ name: 'report.start', params: { listingId: 'demo:1' } }]);
  });

  it('isn’t there when nobody can do it', async () => {
    mountReportButton();
    await screen.findByRole('button', { name: 'Report this listing' });

    TestBed.inject(ActionsFake).setUnavailable('report.start');

    await expect.poll(() => screen.queryByRole('button')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountReportButton({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountReportButton();

    expect(
      (await screen.findAllByRole('button', { name: 'Report this listing' }))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountReportButton({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: AbuseReportsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideAbuseReportsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideActionsFake(),
      ],
    });
    TestBed.createComponent(ReportButtonWidget);
  }
});
