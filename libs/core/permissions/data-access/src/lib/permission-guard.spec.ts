import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { permissionGuard } from './permission-guard';

describe(permissionGuard, () => {
  it('opens the page for somebody who may see it', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideSignedInUser(
          userMother.seller({ permissions: ['selling.sales.view'] }),
        ),
      ],
    });

    await openSales();

    await expect.poll(readHeading).toBe('Sales');
  });

  it('acts as if the page does not exist for others', async () => {
    TestBed.configureTestingModule({
      providers: [provideSignedInUser(userMother.buyer())],
    });

    await openSales();

    await expect.poll(readHeading).toBe('Not found');
  });

  it('asks a visitor to sign in', async () => {
    await openSales();

    await expect.poll(readHeading).toBe('Sign in');
  });

  function readHeading() {
    return screen.getByRole('heading').textContent;
  }

  async function openSales() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: ':market/sales',
            component: Sales,
            canMatch: [permissionGuard('selling.sales.view')],
          },
          { path: ':market/sign-in', component: SignIn },
          { path: '**', component: NotFound },
        ]),
      ],
    });
    await RouterTestingHarness.create('/homes/sales');
  }

  @Component({ template: '<h1>Sales</h1>' })
  class Sales {}

  @Component({ template: '<h1>Sign in</h1>' })
  class SignIn {}

  @Component({ template: '<h1>Not found</h1>' })
  class NotFound {}
});
