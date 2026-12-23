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
import { appTitle } from '@marketplace/entities/app/model';
import {
  AppRepositoryFake,
  appMother,
} from '@marketplace/entities/app/testing';
import {
  ConnectorCatalogSeed,
  provideConnectorCatalogFakes,
} from '@marketplace/integrations/connector-catalog/testing';
import { AvailableConnectorsPage } from '../available-connectors-page/available-connectors-page';

describe(AvailableConnectorsPage, () => {
  it('shows what there is', async () => {
    const apps = appMother.list(3, {});
    await openPage({ apps });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Available connectors',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(appTitle(apps[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      apps: [
        appMother.build({ id: 'demo:1', name: 'Lantern' }),
        appMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ apps: appMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const apps = appMother.list(1, {});
    await openPage({ apps }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(AppRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(appTitle(apps[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ apps: appMother.list(2, { status: 'review' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Put it online (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(AppRepositoryFake)
          .getApps()
          .map(({ status }) => status),
      )
      .toEqual(['live', 'live']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = appMother.list(2);
    await openPage(
      {
        apps: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(appTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(appTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ConnectorCatalogSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideConnectorCatalogFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: AvailableConnectorsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(AppRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
