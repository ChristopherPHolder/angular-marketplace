import { Component, PLATFORM_ID, TransferState } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Subject, firstValueFrom } from 'rxjs';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ConfigurationLoader } from './configuration-loader';
import { marketGuard } from './market-guard';
import { provideConfiguration } from './provide-configuration';

describe('marketGuard', () => {
  it('shows the market in the address, on top of the defaults', async () => {
    const { api, navigate, getMarket } = setUpApp();
    api.onGet('markets/homes/configuration', { name: 'Hearth' });

    await navigate('/homes');

    expect(getMarket()).toMatchObject({
      market: 'homes',
      name: 'Hearth',
      frame: 'header-and-footer',
    });
    await expect.poll(readHeading).toBe('Market');
  });

  it('loads a market once', async () => {
    const { api, navigate } = setUpApp();
    api.onGet('markets/homes/configuration', {});

    await navigate('/homes');
    await navigate('/homes/search');

    expect(api.reads).toHaveLength(1);
  });

  it('says so when there is no such market', async () => {
    const { api, navigate } = setUpApp();
    api.fail('GET', 'markets/hoems/configuration', 404);

    await navigate('/hoems');

    await expect.poll(readHeading).toBe('Not found');
  });

  it("doesn't call it missing when the backend is down", async () => {
    const { api, navigate } = setUpApp();
    api.fail('GET', 'markets/homes/configuration', 503, 'Busy');

    await expect(navigate('/homes')).rejects.toThrow('Busy');
  });

  it('tries again after a failure', async () => {
    const { api, navigate, getMarket } = setUpApp();
    api.fail('GET', 'markets/homes/configuration', 503, 'Busy');
    await expect(navigate('/homes')).rejects.toThrow('Busy');

    api.onGet('markets/homes/configuration', { name: 'Hearth' });
    await navigate('/homes');

    expect(getMarket()).toMatchObject({ name: 'Hearth' });
  });

  it('stays with the market somebody went to last', async () => {
    const { api, navigate, getMarket } = setUpApp();
    const slow = new Subject<object>();
    api.onGet('markets/homes/configuration', firstValueFrom(slow));
    api.onGet('markets/cars/configuration', {});
    const first = navigate('/homes');
    await expect.poll(() => api.reads).toHaveLength(1);

    await navigate('/cars');
    slow.next({});
    await Promise.all([
      first,
      TestBed.inject(ConfigurationLoader).load('homes'),
    ]);

    expect(getMarket()).toMatchObject({ market: 'cars' });
  });

  it('starts the browser with what the server loaded', async () => {
    const sentAlong = await renderOnServer('/homes', { name: 'Hearth' });
    const { api, navigate, getMarket } = setUpApp(sentAlong);

    await navigate('/homes');

    expect(getMarket()).toMatchObject({ name: 'Hearth' });
    expect(api.reads).toEqual([]);
  });

  function readHeading() {
    return screen.getByRole('heading').textContent;
  }

  /** @returns what the page carries to the browser */
  async function renderOnServer(url: string, configuration: object) {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const { api, navigate } = setUpApp();
    api.onGet(`markets${url}/configuration`, configuration);
    await navigate(url);
    const sentAlong = TestBed.inject(TransferState);
    // The last thing that happens to a page before it is sent.
    sentAlong.toJson();
    TestBed.resetTestingModule();
    return sentAlong;
  }

  function setUpApp(sentAlong = new TransferState()) {
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        provideConfiguration(),
        { provide: TransferState, useValue: sentAlong },
        provideRouter([
          { path: 'not-found', component: NotFound },
          {
            path: ':market',
            canMatch: [marketGuard],
            children: [{ path: '**', component: MarketPage }],
          },
        ]),
      ],
    });
    let harness: Promise<RouterTestingHarness> | undefined;
    return {
      api: TestBed.inject(ApiClientFake),
      getMarket: TestBed.inject(MarketStore).configuration,
      navigate: async (url: string) => {
        harness ??= RouterTestingHarness.create();
        await (await harness).navigateByUrl(url);
      },
    };
  }

  @Component({ template: '<h1>Market</h1>' })
  class MarketPage {}

  @Component({ template: '<h1>Not found</h1>' })
  class NotFound {}
});
