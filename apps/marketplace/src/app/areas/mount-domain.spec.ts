import { Component, REQUEST, RESPONSE_INIT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { permissionGuard } from '@marketplace/core/permissions/data-access';
import { Session } from '@marketplace/core/session/util';
import { mountDomain } from './mount-domain';

describe(mountDomain, () => {
  it('opens the pages of the domain', async () => {
    await open('/sales', ['selling.sales.view']);

    expect(heading()).toBe('Sales');
  });

  it('is not found where the domain has no page', async () => {
    const response = await open('/sales/nothing', ['selling.sales.view']);

    expect(heading()).toBe("This page doesn't exist");
    expect(response.status).toBe(404);
  });

  it('says so to somebody whose account may not enter', async () => {
    const response = await open('/sales', []);

    expect(heading()).toBe("You don't have access to this");
    expect(response.status).toBe(403);
  });

  it('makes a visitor sign in first', async () => {
    await open('/sales', undefined);

    expect(heading()).toBe('Sign in');
  });

  it('is not found at its own address where every page needs an id', async () => {
    const response = await open('/people', []);

    expect(heading()).toBe("This page doesn't exist");
    expect(response.status).toBe(404);

    await TestBed.inject(Router).navigateByUrl('/people/7');
    expect(heading()).toBe('Sales');
  });

  async function open(url: string, permissions?: readonly string[]) {
    const response: ResponseInit = {};
    TestBed.configureTestingModule({
      providers: [
        { provide: REQUEST, useValue: null },
        { provide: RESPONSE_INIT, useValue: response },
        provideRouter([
          { path: 'sales/sign-in', component: SignIn },
          mountDomain({
            path: 'sales',
            data: { domainPermission: 'selling.sales.view' },
            loadChildren: async () => [
              {
                path: '',
                pathMatch: 'full',
                canMatch: [permissionGuard('selling.sales.view')],
                component: Sales,
              },
            ],
          }),
          mountDomain({
            path: 'people',
            loadChildren: async () => [
              { path: '', children: [{ path: ':id', component: Sales }] },
            ],
          }),
        ]),
      ],
    });
    TestBed.inject(Session).use(
      permissions && { id: 'demo:1', name: 'Ada', permissions },
    );
    await RouterTestingHarness.create(url);
    return response;
  }

  const heading = () => screen.getByRole('heading').textContent;
});

@Component({ selector: 'mkt-sales', template: '<h1>Sales</h1>' })
class Sales {}

@Component({ selector: 'mkt-sign-in', template: '<h1>Sign in</h1>' })
class SignIn {}
