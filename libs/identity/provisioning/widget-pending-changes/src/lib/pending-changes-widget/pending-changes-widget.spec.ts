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
import { PendingChangesWidget } from '../pending-changes-widget/pending-changes-widget';

describe(PendingChangesWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountPendingChanges({
      seed: { syncRuns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No change is pending');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPendingChanges({ seed: { syncRuns: [] } });

    const words = await screen.findByText('No change is pending');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPendingChanges({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPendingChanges();

    expect(
      (
        await screen.findAllByText(syncRunMother.list(1)[0].connectionName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountPendingChanges({
    seed = {
      syncRuns: syncRunMother.list(4, {
        status: 'running',
        startedAt: '2026-03-02T10:00:00Z',
      }),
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
    TestBed.createComponent(PendingChangesWidget);
    return repository;
  }
});
