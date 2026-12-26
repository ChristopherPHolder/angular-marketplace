import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Modules } from '@marketplace/core/modules/util';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { routes } from './routes';

describe('routes of account/access', () => {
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

  const ADA = { id: 'demo:1', name: 'Ada Buyer', permissions: [] };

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
