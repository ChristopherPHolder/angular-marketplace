import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import { AuthenticationFake } from '@marketplace/core/authentication/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { SignInWithACodePage } from './sign-in-with-a-code-page';

describe(SignInWithACodePage, () => {
  it('lets somebody in who can read their mail', async () => {
    const { url } = openPage();

    await askForCode();
    await userEvent.type(await screen.findByLabelText(/six digits/), CODE);

    await expect.poll(url).toBe('/wheels/purchase/bag');
  });

  it('asks the app as well when the account is protected with one', async () => {
    const { fake, url } = openPage();
    fake.protectWithSecondStep();

    await askForCode();
    await userEvent.type(await screen.findByLabelText(/six digits/), CODE);
    await screen.findByText('Your authenticator app shows them.');
    expect(url()).toBe('/');
    await userEvent.type(screen.getByLabelText(/six digits/), CODE);

    await expect.poll(url).toBe('/wheels/purchase/bag');
  });

  async function askForCode() {
    await fillInForm({ 'E-mail address': ACCOUNT.email });
    await press('Send me a code');
  }

  const { ACCOUNT, CODE } = AuthenticationFake;
  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage() {
    TestBed.configureTestingModule({ providers: [provideAccessFakes()] });
    TestBed.createComponent(SignInWithACodePage, {
      bindings: [inputBinding('returnTo', () => '/wheels/purchase/bag')],
    });
    const router = TestBed.inject(Router);
    return { fake: TestBed.inject(AuthenticationFake), url: () => router.url };
  }
});
