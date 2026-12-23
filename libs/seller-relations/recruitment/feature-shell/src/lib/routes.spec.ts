import { Component, Type, reflectComponentType } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, Routes, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Modules } from '@marketplace/core/modules/util';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { routes } from './routes';

describe('routes of seller-relations/recruitment', () => {
  it('has a page behind every address', async () => {
    await expect(pagesBehind(routes)).resolves.toEqual({
      '': 'seller-relations-seller-prospects-page',
      'seller-prospect/:id': 'seller-relations-seller-prospect-page',
      'record-a-prospect': 'seller-relations-record-a-prospect-page',
      'recruitment-funnel': 'seller-relations-recruitment-funnel-page',
      'send-an-invitation-batch':
        'seller-relations-send-an-invitation-batch-page',
    });
  });

  it('lets visitors sign in first, and brings them back', async () => {
    const router = await open(
      '/wheels/seller-relations/recruitment',
      undefined,
    );

    expect(router.url).toBe(
      '/wheels/sign-in?returnTo=%2Fwheels%2Fseller-relations%2Frecruitment',
    );
  });

  it('does not exist for people who may not see it', async () => {
    await open('/wheels/seller-relations/recruitment', {
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [],
    });

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  it('does not exist where a market switched it off', async () => {
    await open(
      '/wheels/seller-relations/recruitment',
      {
        id: 'demo:1',
        name: 'Ada Buyer',
        permissions: ['seller-relations.recruitment.view'],
      },
      false,
    );

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  it('leaves addresses it does not know to others', async () => {
    await open('/wheels/seller-relations/recruitment/a/long/way/off', {
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['seller-relations.recruitment.view'],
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
            path: ':market/seller-relations/recruitment',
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
