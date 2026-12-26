import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import { AuthenticationFake } from '@marketplace/core/authentication/testing';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import { SignInPage } from './sign-in-page';

describe(SignInPage, () => {
  it('lets somebody in and goes on where they were', async () => {
    const { url } = openPage();

    await fillInForm({
      'E-mail address': ACCOUNT.email,
      Password: ACCOUNT.password,
    });
    await press('Sign in');

    await expect.poll(url).toBe('/wheels/purchase/bag');
  });

  it('says that something is wrong, and not what', async () => {
    const { url } = openPage();

    await fillInForm({ 'E-mail address': ACCOUNT.email, Password: 'guess' });
    await press('Sign in');

    const problem = await screen.findByRole('alert');
    expect(problem.textContent).toContain('That doesn’t match');
    expect(url()).toBe('/');
  });

  it('asks for a code when the account is protected with one', async () => {
    const { fake, url } = openPage();
    fake.protectWithSecondStep();

    await fillInForm({
      'E-mail address': ACCOUNT.email,
      Password: ACCOUNT.password,
    });
    await press('Sign in');
    await userEvent.type(await screen.findByLabelText(/six digits/), CODE);

    await expect.poll(url).toBe('/wheels/purchase/bag');
  });

  it('asks whether to remember somebody only where a market can', async () => {
    const { fake } = openPage({
      rules: { 'account/access': { rememberDays: 14 } },
    });

    await fillInForm({
      'E-mail address': ACCOUNT.email,
      Password: ACCOUNT.password,
      'Remember me': true,
    });
    await press('Sign in');

    await expect
      .poll(() => fake.getLastCredentials())
      .toEqual({ ...ACCOUNT, remember: true });
  });

  it('doesn’t ask about it otherwise', async () => {
    openPage();

    await screen.findByRole('button', { name: 'Sign in' });
    expect(screen.queryByRole('checkbox')).toBeNull();
  });

  it('lets whoever tries the demo in with one click', async () => {
    const { url } = openPage();

    await press('Ada Buyer');

    await expect.poll(url).toBe('/wheels/purchase/bag');
  });

  it('takes the way back along to the other ways in', async () => {
    openPage();

    const link = await screen.findByRole('link', { name: 'I’m new here' });

    await expect
      .poll(() => link.getAttribute('href'))
      .toBe(
        '/wheels/account/access/register?returnTo=%2Fwheels%2Fpurchase%2Fbag',
      );
  });

  const { ACCOUNT, CODE } = AuthenticationFake;
  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage(configuration?: Partial<MarketConfiguration>) {
    TestBed.configureTestingModule({
      providers: [provideAccessFakes(configuration)],
    });
    TestBed.createComponent(SignInPage, {
      bindings: [inputBinding('returnTo', () => '/wheels/purchase/bag')],
    });
    const router = TestBed.inject(Router);
    return { fake: TestBed.inject(AuthenticationFake), url: () => router.url };
  }
});
