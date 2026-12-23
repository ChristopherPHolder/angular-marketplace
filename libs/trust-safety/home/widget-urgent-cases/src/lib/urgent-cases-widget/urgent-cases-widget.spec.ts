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
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/trust-safety/home/testing';
import { UrgentCasesWidget } from '../urgent-cases-widget/urgent-cases-widget';

describe(UrgentCasesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUrgentCases({ options: { count: 2 } });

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
    mountUrgentCases({ label: 'In a tab' });

    await screen.findAllByText(abuseReportMother.list(1)[0].subjectText);
    expect(screen.queryByRole('heading', { name: 'Urgent cases' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUrgentCases({
      seed: { abuseReports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing urgent is open');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUrgentCases({ seed: { abuseReports: [] } });

    const words = await screen.findByText('Nothing urgent is open');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUrgentCases({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUrgentCases();

    expect(
      (await screen.findAllByText(abuseReportMother.list(1)[0].subjectText))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountUrgentCases({
    seed = {
      abuseReports: abuseReportMother.list(4, {
        status: 'open',
        priority: 'high',
        reportedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AbuseReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UrgentCasesWidget);
    return repository;
  }
});
