import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  provideRouter,
  Router,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AuthStore } from '@marketplace/auth/data-access';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SignIn } from './sign-in';

describe(SignIn, () => {
  it('signs the user in', async () => {
    const { auth, clickSignIn } = await mountSignIn('/sign-in');

    await clickSignIn();

    expect(auth.signedIn()).toBe(true);
  });

  it('returns to the page the visitor wanted', async () => {
    const { clickSignIn, getCurrentUrl } = await mountSignIn(
      '/sign-in?redirect=%2Fcheckout',
    );

    await clickSignIn();

    await expect.poll(getCurrentUrl).toBe('/checkout');
  });

  it('goes home instead of following a link to another site', async () => {
    const { clickSignIn, getCurrentUrl } = await mountSignIn(
      '/sign-in?redirect=%2F%2Fevil.example',
    );

    await clickSignIn();

    await expect.poll(getCurrentUrl).toBe('/');
  });

  async function mountSignIn(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [
            { path: '', pathMatch: 'full', component: Dummy },
            { path: 'sign-in', component: SignIn },
            { path: 'checkout', component: Dummy },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    await RouterTestingHarness.create(url);

    return {
      auth: TestBed.inject(AuthStore),
      clickSignIn: async () =>
        userEvent.click(
          await screen.findByRole('button', { name: 'Continue as demo user' }),
        ),
      getCurrentUrl: () => TestBed.inject(Router).url,
    };
  }

  @Component({ template: '' })
  class Dummy {}
});
