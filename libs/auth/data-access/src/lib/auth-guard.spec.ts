import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  provideRouter,
  Router,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { authGuard } from './auth-guard';
import { AuthStore } from './auth-store';

describe(authGuard, () => {
  it('sends visitors to sign in, remembering the page they wanted', async () => {
    const { getCurrentUrl, navigate } = await mountRoutes();

    await navigate('/checkout');

    expect.soft(getCurrentUrl()).toBe('/sign-in?redirect=%2Fcheckout');
    expect(
      await screen.findByRole('heading', { name: 'Sign in' }),
    ).toBeTruthy();
  });

  it('lets signed-in users through', async () => {
    const { auth, getCurrentUrl, navigate } = await mountRoutes();
    auth.signIn({ name: 'Ada' });

    await navigate('/checkout');

    expect.soft(getCurrentUrl()).toBe('/checkout');
    expect(
      await screen.findByRole('heading', { name: 'Checkout' }),
    ).toBeTruthy();
  });

  async function mountRoutes() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [
            { path: 'sign-in', component: Dummy, data: { name: 'Sign in' } },
            {
              path: 'checkout',
              component: Dummy,
              data: { name: 'Checkout' },
              canActivate: [authGuard],
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    const harness = await RouterTestingHarness.create();

    return {
      auth: TestBed.inject(AuthStore),
      getCurrentUrl: () => TestBed.inject(Router).url,
      navigate: (url: string) => harness.navigateByUrl(url),
    };
  }

  @Component({ template: `<h1>{{ name() }}</h1>` })
  class Dummy {
    readonly name = input.required<string>();
  }
});
