import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Route, Router, Routes, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { marketMother } from '@marketplace/core/configuration/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { Session } from '@marketplace/core/session/util';
import { Area, mountArea, mountAt } from './mount-area';

describe(mountArea, () => {
  it('opens a domain of the area', async () => {
    await open('/discovery/landing');

    expect(heading()).toBe('Welcome');
  });

  it("is not found where the area doesn't have such a domain", async () => {
    await open('/discovery/nothing');

    expect(heading()).toBe("This page doesn't exist");
  });

  it("isn't downloaded before somebody goes there", async () => {
    const { load } = await open('/');

    expect(load).toHaveBeenCalledTimes(1);
  });
});

describe('the address of an area itself', () => {
  it('leads to the first domain this market has', async () => {
    expect(await urlOf('/homes/orders')).toBe('/homes/orders/history');
    expect(await urlOf('/homes/orders', { modules: ['orders/returns'] })).toBe(
      '/homes/orders/returns',
    );
  });

  it('prefers a domain that was made to begin with', async () => {
    const modules = ['orders/history', 'orders/overview'];

    expect(await urlOf('/homes/orders', { modules })).toBe(
      '/homes/orders/overview',
    );
  });

  it('skips a domain that only has pages about one thing', async () => {
    const modules = ['orders/parcel', 'orders/returns'];

    expect(await urlOf('/homes/orders', { modules })).toBe(
      '/homes/orders/returns',
    );
  });

  it('keeps what else is in the address', async () => {
    expect(await urlOf('/homes/orders?from=mail')).toBe(
      '/homes/orders/history?from=mail',
    );
  });

  it('skips what somebody may not open, but lets visitors sign in for it', async () => {
    const modules = ['orders/desk', 'orders/returns'];

    expect(await urlOf('/homes/orders', { modules, permissions: [] })).toBe(
      '/homes/orders/returns',
    );
    expect(await urlOf('/homes/orders', { modules })).toBe(
      '/homes/orders/desk',
    );
  });

  it('does not ask somebody to sign in who has done that', async () => {
    const modules = ['orders/access', 'orders/returns'];

    expect(await urlOf('/homes/orders', { modules })).toBe(
      '/homes/orders/access',
    );
    expect(await urlOf('/homes/orders', { modules, permissions: [] })).toBe(
      '/homes/orders/returns',
    );
  });

  it("doesn't exist where nothing of the area is open", async () => {
    for (const modules of [[], ['orders/parcel']]) {
      expect(await urlOf('/homes/orders', { modules })).toBe('/homes/orders');
      expect(heading()).toBe("This page doesn't exist");
    }
  });

  it('tells somebody who may open none of it', async () => {
    const modules = ['orders/desk'];

    expect(await urlOf('/homes/orders', { modules, permissions: [] })).toBe(
      '/homes/orders/desk',
    );
  });

  const domain = (path: string, routes: Routes): Route => ({
    path,
    canMatch: [moduleGuard(`orders/${path}`)],
    loadChildren: async () => routes,
  });

  /** Where somebody ends up. */
  async function urlOf(
    url: string,
    {
      modules = ['orders/history', 'orders/returns'],
      permissions,
    }: {
      modules?: readonly string[];
      permissions?: readonly string[];
    } = {},
  ) {
    const start: Routes = [{ path: '', component: Landing }];
    const domains = [
      domain('access', start),
      domain('parcel', [
        { path: '', children: [{ path: ':id', component: Landing }] },
      ]),
      {
        ...domain('desk', start),
        data: { domainPermission: 'orders.desk.view' },
      },
      domain('history', start),
      domain('returns', start),
      domain('overview', start),
    ];
    TestBed.resetTestingModule().configureTestingModule({
      providers: [
        provideRouter([
          {
            path: ':market',
            children: [
              mountArea({
                path: 'orders',
                domains: [],
                load: async () => domains,
              }),
            ],
          },
        ]),
      ],
    });
    TestBed.inject(MarketStore).use(marketMother.homes({ modules }));
    TestBed.inject(Session).use(
      permissions && { id: 'demo:1', name: 'Ada', permissions },
    );
    await RouterTestingHarness.create(url);
    return TestBed.inject(Router).url;
  }
});

describe(mountAt, () => {
  it('shows a domain at another address as well', async () => {
    await open('/');

    expect(heading()).toBe('Welcome');
  });

  it("leaves an address free for a domain that isn't built", () => {
    expect(mountAt('', ['discovery', 'trends'], [discovery()])).toEqual([]);
    expect(mountAt('', ['account', 'access'], [discovery()])).toEqual([]);
  });
});

async function open(url: string) {
  const area = discovery();
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        ...mountAt('', ['discovery', 'landing'], [area]),
        mountArea(area),
      ]),
    ],
  });
  await RouterTestingHarness.create(url);
  return area;
}

const discovery = () =>
  ({
    path: 'discovery',
    domains: ['landing'],
    load: vi.fn(async () => [
      {
        path: 'landing',
        loadChildren: async () => [{ path: '', component: Landing }],
      },
    ]),
  }) satisfies Area;

const heading = () => screen.getByRole('heading').textContent;

@Component({ selector: 'mkt-landing', template: '<h1>Welcome</h1>' })
class Landing {}
