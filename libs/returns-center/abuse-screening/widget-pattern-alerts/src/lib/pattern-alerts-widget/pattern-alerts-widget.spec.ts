import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import {
  AbuseScreeningSeed,
  provideAbuseScreeningFakes,
} from '@marketplace/returns-center/abuse-screening/testing';
import { PatternAlertsWidget } from '../pattern-alerts-widget/pattern-alerts-widget';

describe(PatternAlertsWidget, () => {
  it('names the groups and what they come to', async () => {
    mountPatternAlerts();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountPatternAlerts({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountPatternAlerts({
      seed: { abuseReports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No alerts');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPatternAlerts({ seed: { abuseReports: [] } });

    const words = await screen.findByText('No alerts');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPatternAlerts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPatternAlerts({
    seed = { abuseReports: abuseReportMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AbuseScreeningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAbuseScreeningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AbuseReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PatternAlertsWidget);
    return repository;
  }
});
