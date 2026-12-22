import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideSecurityFakes } from '@marketplace/account/security/testing';
import { AccountSecurityFake } from '@marketplace/core/authentication/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PasswordPage } from './password-page';

describe(PasswordPage, () => {
  it('changes the password, and says what else happened', async () => {
    const { account } = openPage();

    await fillInForm({ 'New password': 'four quiet harbour boats' });
    await press('Change my password');

    expect(
      await screen.findByRole('heading', { name: /You have a new password/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(account.getPassword()).toBe('four quiet harbour boats');
    expect(await account.devices()).toHaveLength(1);
  });

  it('wants to know who it is first', async () => {
    openPage({ isConfirmed: false });
    expect(screen.queryByLabelText(/New password/)).toBeNull();

    await press('Confirm that it’s you');

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toContain('/account/access/confirm-identity');
  });

  it('asks once more when that was too long ago', async () => {
    const { account } = openPage();
    account.refuse('expired');

    await fillInForm({ 'New password': 'four quiet harbour boats' });
    await press('Change my password');

    expect(
      await screen.findByRole('button', { name: 'Confirm that it’s you' }),
    ).toBeInstanceOf(HTMLElement);
    expect(account.getPassword()).toBeUndefined();
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage(state?: { isConfirmed: boolean }) {
    TestBed.configureTestingModule({
      providers: [provideSecurityFakes(state)],
    });
    TestBed.createComponent(PasswordPage);
    return { account: TestBed.inject(AccountSecurityFake) };
  }
});
