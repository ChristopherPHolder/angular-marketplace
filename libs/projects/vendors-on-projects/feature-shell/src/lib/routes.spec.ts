import { Component, Type, reflectComponentType } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, Routes, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Modules } from '@marketplace/core/modules/util';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { routes } from './routes';

describe('routes of projects/vendors-on-projects', () => {
  it('has a page behind every address', async () => {
    await expect(pagesBehind(routes)).resolves.toEqual({
      '': 'projects-project-vendors-page',
      'project-vendor/:id': 'projects-project-vendor-page',
      'engage-a-vendor': 'projects-engage-a-vendor-page',
      'vendor-spend': 'projects-vendor-spend-page',
      'accept-a-deliverable': 'projects-accept-a-deliverable-page',
    });
  });

  it('lets visitors sign in first, and brings them back', async () => {
    const router = await open(
      '/wheels/projects/vendors-on-projects',
      undefined,
    );

    expect(router.url).toBe(
      '/wheels/sign-in?returnTo=%2Fwheels%2Fprojects%2Fvendors-on-projects',
    );
  });

  it('does not exist for people who may not see it', async () => {
    await open('/wheels/projects/vendors-on-projects', {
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
      '/wheels/projects/vendors-on-projects',
      {
        id: 'demo:1',
        name: 'Ada Buyer',
        permissions: ['projects.vendors-on-projects.view'],
      },
      false,
    );

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  it('leaves addresses it does not know to others', async () => {
    await open('/wheels/projects/vendors-on-projects/a/long/way/off', {
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['projects.vendors-on-projects.view'],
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
            path: ':market/projects/vendors-on-projects',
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
