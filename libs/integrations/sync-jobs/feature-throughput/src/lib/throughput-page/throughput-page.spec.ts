import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { syncRunTitle } from '@marketplace/entities/sync-run/model';
import {
  SyncRunRepositoryFake,
  syncRunMother,
} from '@marketplace/entities/sync-run/testing';
import {
  SyncJobsSeed,
  provideSyncJobsFakes,
} from '@marketplace/integrations/sync-jobs/testing';
import { ThroughputPage } from '../throughput-page/throughput-page';

describe(ThroughputPage, () => {
  it('shows the newest', async () => {
    openPage({ syncRuns: [syncRunMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          syncRunTitle(syncRunMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ syncRuns: syncRunMother.list(3, { status: 'running' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Running')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ syncRuns: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(syncRunTitle(syncRunMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Sync runs/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/integrations/sync-jobs');
  });

  function openPage(seed: SyncJobsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSyncJobsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SyncRunRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ThroughputPage);
    return fake;
  }
});
