import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  InstalledAppsSeed,
  provideInstalledAppsFakes,
} from '@marketplace/developers/installed-apps/testing';
import {
  InstalledAppRepositoryFake,
  installedAppMother,
} from '@marketplace/entities/installed-app/testing';
import { AppUpdatesWidget } from '../app-updates-widget/app-updates-widget';

describe(AppUpdatesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountAppUpdates({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(installedAppMother.list(4).map((one) => one.appName)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountAppUpdates({ label: 'In a tab' });

    await screen.findAllByText(installedAppMother.list(1)[0].appName);
    expect(
      screen.queryByRole('heading', { name: 'Apps waiting for you' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountAppUpdates({
      seed: { installedApps: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No app asks for anything');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAppUpdates({ seed: { installedApps: [] } });

    const words = await screen.findByText('No app asks for anything');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAppUpdates({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAppUpdates();

    expect(
      (await screen.findAllByText(installedAppMother.list(1)[0].appName))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountAppUpdates({
    seed = { installedApps: installedAppMother.list(4, { status: 'asks' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: InstalledAppsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInstalledAppsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(InstalledAppRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AppUpdatesWidget);
    return repository;
  }
});
