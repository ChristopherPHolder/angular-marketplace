import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { provideSession } from '@marketplace/core/session/data-access';
import { userMother } from '@marketplace/core/session/testing';
import { SignInPage } from './sign-in-page';

describe(SignInPage, () => {
  it('goes back to where somebody came from', async () => {
    const { api, router, fillIn } = await open('?returnTo=%2Fshoes%2Fbag');
    api.onPost('session', userMother.buyer());

    await fillIn();

    await expect.poll(() => router.url).toBe('/shoes/bag');
  });

  it("doesn't send anybody to another site", async () => {
    const { api, router, fillIn } = await open(
      '?returnTo=https:%2F%2Felsewhere.invalid',
    );
    api.onPost('session', userMother.buyer());

    await fillIn();

    await expect.poll(() => router.url).toBe('/shoes');
  });

  it('explains a wrong password and keeps the page', async () => {
    const { api, router, fillIn } = await open();
    api.fail('POST', 'session', 401, 'No');

    await fillIn();

    expect((await screen.findByRole('alert')).textContent).toContain(
      "don't belong together",
    );
    expect(router.url).toBe('/shoes/sign-in');
  });

  it("doesn't blame the password when our server can't be reached", async () => {
    const { api, fillIn } = await open();
    api.fail('POST', 'session', 503, 'Busy');

    await fillIn();

    expect((await screen.findByRole('alert')).textContent).toContain(
      "couldn't reach our server",
    );
  });

  async function open(query = '') {
    @Component({ template: '' })
    class Page {}

    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        { provide: ErrorReporter, useValue: { report: vi.fn() } },
        provideSession(),
        provideMarket({ market: 'shoes' }),
        provideRouter(
          [
            { path: 'shoes/sign-in', component: SignInPage },
            { path: '**', component: Page },
          ],
          withComponentInputBinding(),
        ),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet('session', null);
    await RouterTestingHarness.create(`/shoes/sign-in${query}`);

    return {
      api,
      router: TestBed.inject(Router),
      fillIn: async () => {
        await userEvent.type(
          screen.getByLabelText('Email address'),
          'ada@mail.invalid',
        );
        await userEvent.type(screen.getByLabelText('Password'), 'demo');
        await userEvent.click(screen.getByRole('button', { name: 'Sign in' }));
      },
    };
  }
});
