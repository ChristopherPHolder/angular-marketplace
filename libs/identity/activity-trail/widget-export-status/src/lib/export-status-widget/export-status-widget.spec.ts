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
  ActivityTrailSeed,
  provideActivityTrailFakes,
} from '@marketplace/identity/activity-trail/testing';
import { ExportStatusWidget } from '../export-status-widget/export-status-widget';

describe(ExportStatusWidget, () => {
  it('adds up what counts', async () => {
    mountExportStatus();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountExportStatus({
      seed: { reports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No export was asked for');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExportStatus({ seed: { reports: [] } });

    const words = await screen.findByText('No export was asked for');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExportStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountExportStatus({
    seed = { reports: reportMother.list(4, { status: 'published' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ActivityTrailSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideActivityTrailFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExportStatusWidget);
    return repository;
  }
});
