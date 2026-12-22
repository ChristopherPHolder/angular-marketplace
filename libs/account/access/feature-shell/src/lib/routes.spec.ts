import { Component, Type, reflectComponentType } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, Routes, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Modules } from '@marketplace/core/modules/util';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { routes } from './routes';

describe('routes of account/access', () => {
  it('has a page behind every address', async () => {
    await expect(pagesBehind(routes)).resolves.toEqual({
      '': 'account-sign-in-page',
      register: 'account-register-page',
      'reset-password': 'account-reset-password-page',
      'sign-in-with-a-code': 'account-sign-in-with-a-code-page',
      'confirm-identity': 'account-confirm-identity-page',
      'choose-a-company': 'account-choose-a-company-page',
    });
  });

  it('sends whoever is in already on to where they wanted to go', async () => {
    const router = await open(
      '/wheels/account/access?returnTo=%2Fwheels%2Fpurchase%2Fbag',
      ADA,
    );

    expect(router.url).toBe('/wheels/purchase/bag');
  });

  it('asks only somebody who is in whether it is still them', async () => {
    const router = await open('/wheels/account/access/confirm-identity');

    expect(router.url).toContain('/wheels/sign-in?returnTo=');
  });

  it('leaves addresses it does not know to others', async () => {
    await open('/wheels/account/access/a/long/way/off', ADA);

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  const ADA = { id: 'demo:1', name: 'Ada Buyer', permissions: [] };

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

  async function open(url: string, user?: SessionUser): Promise<Router> {
    TestBed.configureTestingModule({
      providers: [
        { provide: Modules, useValue: { isOn: () => true } },
        provideRouter([
          {
            path: ':market/account/access',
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
