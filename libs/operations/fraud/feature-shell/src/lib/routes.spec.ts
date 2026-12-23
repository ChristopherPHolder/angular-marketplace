import { Component, Type, reflectComponentType } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, Routes, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { routes } from './routes';

describe('routes of operations/fraud', () => {
  it('has a page behind every address', async () => {
    await expect(pagesBehind(routes)).resolves.toEqual({
      '': 'operations-fraud-alerts-page',
      'fraud-rules': 'operations-fraud-rules-page',
      'fraud-case/:id': 'operations-fraud-case-page',
    });
  });

  it('lets visitors sign in first, and brings them back', async () => {
    const router = await open('/wheels/operations/fraud', undefined);

    expect(router.url).toBe(
      '/wheels/sign-in?returnTo=%2Fwheels%2Foperations%2Ffraud',
    );
  });

  it('does not exist for people who may not see it', async () => {
    await open('/wheels/operations/fraud', {
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [],
    });

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  it('lets nobody change the rules who only looks', async () => {
    await open('/wheels/operations/fraud/fraud-rules', {
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['operations.fraud.view'],
    });

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  it('leaves addresses it does not know to others', async () => {
    await open('/wheels/operations/fraud/a/long/way/off', {
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['operations.fraud.view'],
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
  ): Promise<Router> {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: ':market/operations/fraud',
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
