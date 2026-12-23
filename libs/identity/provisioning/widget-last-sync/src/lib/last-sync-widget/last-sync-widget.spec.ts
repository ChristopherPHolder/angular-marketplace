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
  ProvisioningSeed,
  provideProvisioningFakes,
} from '@marketplace/identity/provisioning/testing';
import { LastSyncWidget } from '../last-sync-widget/last-sync-widget';

describe(LastSyncWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLastSync({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(
        syncRunMother.list(4).map((one) => `${one.connectionName}: ${one.job}`),
      ),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLastSync({ label: 'In a tab' });

    await screen.findAllByText(
      `${syncRunMother.list(1)[0].connectionName}: ${syncRunMother.list(1)[0].job}`,
    );
    expect(screen.queryByRole('heading', { name: 'Last syncs' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLastSync({ seed: { syncRuns: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing has synced');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLastSync({ seed: { syncRuns: [] } });

    const words = await screen.findByText('Nothing has synced');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLastSync({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLastSync();

    expect(
      (
        await screen.findAllByText(
          `${syncRunMother.list(1)[0].connectionName}: ${syncRunMother.list(1)[0].job}`,
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountLastSync({
    seed = {
      syncRuns: syncRunMother.list(4, { startedAt: '2026-03-02T10:00:00Z' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProvisioningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProvisioningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SyncRunRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LastSyncWidget);
    return repository;
  }
});
