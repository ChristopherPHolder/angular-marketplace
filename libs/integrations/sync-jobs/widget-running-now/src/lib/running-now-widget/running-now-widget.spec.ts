import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SyncRunRepositoryFake,
  syncRunMother,
} from '@marketplace/entities/sync-run/testing';
import {
  SyncJobsSeed,
  provideSyncJobsFakes,
} from '@marketplace/integrations/sync-jobs/testing';
import { RunningNowWidget } from '../running-now-widget/running-now-widget';

describe(RunningNowWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountRunningNow({ seed: { syncRuns: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is running');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRunningNow({ seed: { syncRuns: [] } });

    const words = await screen.findByText('Nothing is running');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRunningNow({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRunningNow();

    expect(
      (
        await screen.findAllByText(syncRunMother.list(1)[0].connectionName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountRunningNow({
    seed = {
      syncRuns: syncRunMother.list(4, {
        status: 'running',
        startedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SyncJobsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSyncJobsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SyncRunRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RunningNowWidget);
    return repository;
  }
});
