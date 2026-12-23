import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/reporting/home/testing';
import { BrokenReportsWidget } from '../broken-reports-widget/broken-reports-widget';

describe(BrokenReportsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountBrokenReports({ options: { count: 2 } });

    await screen.findAllByText(reportMother.list(1)[0].title);
    expect(screen.queryByText(reportMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountBrokenReports({ label: 'In a tab' });

    await screen.findAllByText(reportMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Broken reports' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountBrokenReports({
      seed: { reports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every report works');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBrokenReports({ seed: { reports: [] } });

    const words = await screen.findByText('Every report works');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBrokenReports({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBrokenReports();

    expect(
      (await screen.findAllByText(reportMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountBrokenReports({
    seed = { reports: reportMother.list(4, { status: 'published', rows: 0 }) },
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
    const repository = TestBed.inject(ReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BrokenReportsWidget);
    return repository;
  }
});
