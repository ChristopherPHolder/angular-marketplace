import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { marketMother } from '@marketplace/core/configuration/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { signIn } from '@marketplace/core/session/testing';
import { staffConfiguration } from '@marketplace/shell/staff';
import { appConfig } from './app.config';
import { areas } from './registry/areas';

const homes = marketMother.homes({ frame: 'header-and-footer' });

describe('staffRoutes', () => {
  // The whole app starts, with every part of it to load.
  vi.setConfig({ testTimeout: 30_000 });

  it('leads to the first part somebody may open, in the look for staff', async () => {
    const router = await open(['studio.themes.view']);

    expect(router.url).toBe(`/${homes.market}/studio/themes`);
    expect(configuration()).toMatchObject({
      frame: 'dashboard',
      language: 'en',
    });
  });

  it('gives the market back its own look', async () => {
    const router = await open(['studio.themes.view']);

    await router.navigateByUrl(`/${homes.market}`);

    expect(configuration()).toMatchObject({
      frame: homes.frame,
      language: homes.language,
    });
  });

  it('asks visitors to sign in first', async () => {
    const router = await open(undefined);

    expect(router.url).toContain('returnTo=');
    expect(configuration().frame).toBe(homes.frame);
  });

  it('shows visitors a page somebody built in the look of the market', async () => {
    await open(undefined, 'content/pages/page/about-us');

    expect(configuration()).toMatchObject({
      frame: homes.frame,
      language: homes.language,
    });
    expect(TestBed.inject(Router).url).toContain('content/pages');
  });

  it('has every page for staff in its menu', () => {
    const { navigation } = staffConfiguration(homes, areas);
    const pages = areas
      .filter(({ isForStaff }) => isForStaff)
      .flatMap(({ path, domains }) => domains.map((one) => `${path}/${one}`));

    expect(navigation.map(({ path }) => path).sort()).toEqual(pages.sort());
  });

  const configuration = () => TestBed.inject(MarketStore).configuration();

  async function open(
    permissions: readonly string[] | undefined,
    path = 'studio',
  ) {
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideApiClientFake()],
    });
    const at = `markets/${homes.market}`;
    TestBed.inject(ApiClientFake)
      .onGet('session', null)
      .onGet(`${at}/configuration`, homes)
      .onGet(`${at}/draft`, {
        revision: 1,
        published: homes,
        changes: {},
        problems: [],
      })
      .onGet(`${at}/listings`, { items: [], total: 0 });
    await TestBed.inject(ApplicationInitStatus).donePromise;
    if (permissions) signIn({ id: 'demo:3', name: 'Ada', permissions });
    await RouterTestingHarness.create(`/${homes.market}/${path}`);
    return TestBed.inject(Router);
  }
});
