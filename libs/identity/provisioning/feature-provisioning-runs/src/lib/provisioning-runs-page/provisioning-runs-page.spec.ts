import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { syncRunTitle } from '@marketplace/entities/sync-run/model';
import {
  SyncRunRepositoryFake,
  syncRunMother,
} from '@marketplace/entities/sync-run/testing';
import {
  ProvisioningSeed,
  provideProvisioningFakes,
} from '@marketplace/identity/provisioning/testing';
import { ProvisioningRunsPage } from '../provisioning-runs-page/provisioning-runs-page';

describe(ProvisioningRunsPage, () => {
  it('shows what there is', async () => {
    const syncRuns = syncRunMother.list(3, {});
    await openPage({ syncRuns });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Provisioning runs',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(syncRunTitle(syncRuns[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ syncRuns: syncRunMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const syncRuns = syncRunMother.list(1, {});
    await openPage({ syncRuns }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(SyncRunRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(syncRunTitle(syncRuns[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ syncRuns: syncRunMother.list(2, { status: 'failed' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(SyncRunRepositoryFake)
          .getSyncRuns()
          .map(({ status }) => status),
      )
      .toEqual(['running', 'running']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = syncRunMother.list(2);
    await openPage(
      {
        syncRuns: [
          { ...first, status: 'running' },
          { ...second, status: 'succeeded' },
        ],
      },
      '?status=succeeded',
    );

    expect(
      (await screen.findAllByText(syncRunTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(syncRunTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ProvisioningSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideProvisioningFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ProvisioningRunsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SyncRunRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
