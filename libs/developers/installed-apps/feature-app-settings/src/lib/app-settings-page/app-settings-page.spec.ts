import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideInstalledAppsFakes } from '@marketplace/developers/installed-apps/testing';
import {
  InstalledAppStatus,
  installedAppTitle,
} from '@marketplace/entities/installed-app/model';
import {
  InstalledAppRepositoryFake,
  installedAppMother,
} from '@marketplace/entities/installed-app/testing';
import { AppSettingsPage } from '../app-settings-page/app-settings-page';

describe(AppSettingsPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(installedAppTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(installedAppTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(installedAppTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'active' });

    await userEvent.click(await screen.findByRole('button', { name: 'Pause' }));

    await expect
      .poll(() => fake.getInstalledApps())
      .toMatchObject([{ status: 'paused' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Installed')).length).toBeGreaterThan(0);
  });

  const ONE = installedAppMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: InstalledAppStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideInstalledAppsFakes({ installedApps: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(InstalledAppRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AppSettingsPage);
    return fake;
  }
});
