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
import {
  InstalledAppsSeed,
  provideInstalledAppsFakes,
} from '@marketplace/developers/installed-apps/testing';
import { installedAppTitle } from '@marketplace/entities/installed-app/model';
import {
  InstalledAppRepositoryFake,
  installedAppMother,
} from '@marketplace/entities/installed-app/testing';
import { InstalledAppsPage } from '../installed-apps-page/installed-apps-page';

describe(InstalledAppsPage, () => {
  it('shows what there is', async () => {
    const installedApps = installedAppMother.list(3, {});
    await openPage({ installedApps });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Installed apps' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(installedAppTitle(installedApps[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { installedApps: installedAppMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const installedApps = installedAppMother.list(1, {});
    await openPage({ installedApps }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(InstalledAppRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(installedAppTitle(installedApps[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      installedApps: installedAppMother.list(2, { status: 'active' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pause (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(InstalledAppRepositoryFake)
          .getInstalledApps()
          .map(({ status }) => status),
      )
      .toEqual(['paused', 'paused']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = installedAppMother.list(2);
    await openPage(
      {
        installedApps: [
          { ...first, status: 'active' },
          { ...second, status: 'asks' },
        ],
      },
      '?status=asks',
    );

    expect(
      (await screen.findAllByText(installedAppTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(installedAppTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: InstalledAppsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideInstalledAppsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: InstalledAppsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(InstalledAppRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
