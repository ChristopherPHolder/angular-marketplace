import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { authGuard } from './auth-guard';
import { AuthStore } from './auth-store';

@Component({ template: '' })
class Page {}

describe('authGuard', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'sign-in', component: Page },
          { path: 'checkout', component: Page, canActivate: [authGuard] },
        ]),
      ],
    }),
  );

  it('redirects visitors to sign in, remembering the page', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/checkout');
    expect(router.url).toBe('/sign-in?redirect=%2Fcheckout');
  });

  it('lets signed-in users through', async () => {
    TestBed.inject(AuthStore).signIn({ name: 'Demo' });
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/checkout');
    expect(router.url).toBe('/checkout');
  });
});
