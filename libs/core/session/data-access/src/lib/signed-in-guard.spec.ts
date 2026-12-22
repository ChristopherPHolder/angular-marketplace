import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Session } from '@marketplace/core/session/util';
import { signedInGuard } from './signed-in-guard';

describe('signedInGuard', () => {
  it('lets somebody who is signed in through', async () => {
    const { navigate, getUrl } = await mountRoutes();
    TestBed.inject(Session).use({ id: '1', name: 'Ada', permissions: [] });

    await navigate('/homes/orders');

    expect(getUrl()).toBe('/homes/orders');
  });

  it("sends a visitor to the market's sign-in, and back afterwards", async () => {
    const { navigate, getUrl } = await mountRoutes();

    await navigate('/homes/orders?page=2');

    expect(getUrl()).toBe(
      '/homes/sign-in?returnTo=%2Fhomes%2Forders%3Fpage%3D2',
    );
  });

  it('works on a page whose code is already there', async () => {
    const { navigate, getUrl } = await mountRoutes();

    await navigate('/homes/messages');

    expect(getUrl()).toBe('/homes/sign-in?returnTo=%2Fhomes%2Fmessages');
  });

  async function mountRoutes() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: ':market',
            children: [
              { path: 'sign-in', component: Page },
              {
                path: 'orders',
                canMatch: [signedInGuard],
                component: Page,
              },
              {
                path: 'messages',
                canActivate: [signedInGuard],
                component: Page,
              },
            ],
          },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    return {
      navigate: (url: string) => harness.navigateByUrl(url),
      getUrl: () => TestBed.inject(Router).url,
    };
  }

  @Component({ template: '' })
  class Page {}
});
