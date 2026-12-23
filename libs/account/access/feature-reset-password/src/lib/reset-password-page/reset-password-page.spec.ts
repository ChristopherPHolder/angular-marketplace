import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import {
  AccountSecurityFake,
  AuthenticationFake,
} from '@marketplace/core/authentication/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ResetPasswordPage } from './reset-password-page';

describe(ResetPasswordPage, () => {
  it('lets somebody choose a new password after a code', async () => {
    const { url } = openPage();

    await fillInForm({ 'E-mail address': ACCOUNT.email });
    await press('Send me a code');
    await userEvent.type(await screen.findByLabelText(/six digits/), CODE);
    await screen.findByRole('heading', { name: 'Choose a new password' });
    await fillInForm({ 'New password': 'blue kettle song' });
    await press('Save my password');

    await expect.poll(url).toBe('/wheels/purchase/bag');
    expect(TestBed.inject(AccountSecurityFake).getPassword()).toBe(
      'blue kettle song',
    );
  });

  it('goes no further with a wrong code', async () => {
    openPage();

    await fillInForm({ 'E-mail address': ACCOUNT.email });
    await press('Send me a code');
    await userEvent.type(await screen.findByLabelText(/six digits/), '000000');

    expect((await screen.findByRole('alert')).textContent).toContain(
      'That doesn’t match',
    );
    expect(screen.queryByText('Choose a new password')).toBeNull();
  });

  const { ACCOUNT, CODE } = AuthenticationFake;
  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage() {
    TestBed.configureTestingModule({ providers: [provideAccessFakes()] });
    TestBed.createComponent(ResetPasswordPage, {
      bindings: [inputBinding('returnTo', () => '/wheels/purchase/bag')],
    });
    const router = TestBed.inject(Router);
    return { url: () => router.url };
  }
});
