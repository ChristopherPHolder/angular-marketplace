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
import { HighRiskTodayWidget } from '../high-risk-today-widget/high-risk-today-widget';

describe(HighRiskTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountHighRiskToday({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(abuseReportMother.list(4).map((one) => one.subjectText)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountHighRiskToday({ label: 'In a tab' });

    await screen.findAllByText(abuseReportMother.list(1)[0].subjectText);
    expect(screen.queryByRole('heading', { name: 'High risk' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountHighRiskToday({
      seed: { abuseReports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No high risk today');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountHighRiskToday({ seed: { abuseReports: [] } });

    const words = await screen.findByText('No high risk today');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountHighRiskToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountHighRiskToday();

    expect(
      (await screen.findAllByText(abuseReportMother.list(1)[0].subjectText))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountHighRiskToday({
    seed = {
      abuseReports: abuseReportMother.list(4, {
        status: 'open',
        reportedAt: '2026-03-02T10:00:00Z',
      }),
    },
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
    TestBed.createComponent(HighRiskTodayWidget);
    return repository;
  }
});
