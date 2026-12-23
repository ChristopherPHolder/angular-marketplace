import { Component, Type, reflectComponentType } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, Routes, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Modules } from '@marketplace/core/modules/util';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { routes } from './routes';

describe('routes of seller-success/growth-advisor', () => {
  it('has a page behind every address', async () => {
    await expect(pagesBehind(routes)).resolves.toEqual({
      '': 'seller-success-growth-opportunities-page',
      'growth-opportunity/:id': 'seller-success-growth-opportunity-page',
      'accept-a-suggestion': 'seller-success-accept-a-suggestion-page',
      'growth-potential': 'seller-success-growth-potential-page',
      'dismiss-suggestions': 'seller-success-dismiss-suggestions-page',
    });
  });

  it('lets visitors sign in first, and brings them back', async () => {
    const router = await open(
      '/wheels/seller-success/growth-advisor',
      undefined,
    );

    expect(router.url).toBe(
      '/wheels/sign-in?returnTo=%2Fwheels%2Fseller-success%2Fgrowth-advisor',
    );
  });

  it('does not exist where a market switched it off', async () => {
    await open(
      '/wheels/seller-success/growth-advisor',
      {
        id: 'demo:1',
        name: 'Ada Buyer',
        permissions: ['seller-success.growth-advisor.view'],
      },
      false,
    );

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  it('leaves addresses it does not know to others', async () => {
    await open('/wheels/seller-success/growth-advisor/a/long/way/off', {
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['seller-success.growth-advisor.view'],
    });

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  /** The selector of the page each address leads to. */
  async function pagesBehind(
    routes: Routes,
  ): Promise<Record<string, string | undefined>> {
    const pages = routes.flatMap((route) => route.children ?? [route]);
    const loaded = await Promise.all(
      pages.map(async ({ path = '', loadComponent }) => {
        const page = (await loadComponent?.()) as Type<unknown>;
        return [path, reflectComponentType(page)?.selector];
      }),
    );
    return Object.fromEntries(loaded);
  }

  async function open(
    url: string,
    user: SessionUser | undefined,
    isOn = true,
  ): Promise<Router> {
    TestBed.configureTestingModule({
      providers: [
        { provide: Modules, useValue: { isOn: () => isOn } },
        provideRouter([
          {
            path: ':market/seller-success/growth-advisor',
            children: [...routes, { path: '**', component: NothingHere }],
          },
          { path: '**', component: NothingHere },
        ]),
      ],
    });
    TestBed.inject(Session).use(user);
    await RouterTestingHarness.create(url);
    return TestBed.inject(Router);
  }

  @Component({ template: '<h1>Nothing here</h1>' })
  class NothingHere {}
});
