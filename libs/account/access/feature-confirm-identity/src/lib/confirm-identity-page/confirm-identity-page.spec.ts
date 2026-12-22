import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import { AuthenticationFake } from '@marketplace/core/authentication/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ConfirmIdentityPage } from './confirm-identity-page';

describe(ConfirmIdentityPage, () => {
  it('lets somebody go on with what they were about to do', async () => {
    const { fake, url } = openPage();

    await fillInForm({ Password: ACCOUNT.password });
    await press('It’s me');

    await expect.poll(url).toBe('/wheels/purchase/bag');
    expect(fake.isIdentityConfirmed()).toBe(true);
  });

  it('keeps somebody else out', async () => {
    const { fake } = openPage();

    await fillInForm({ Password: 'guess' });
    await press('It’s me');

    await screen.findByRole('alert');
    expect(fake.isIdentityConfirmed()).toBe(false);
  });

  const { ACCOUNT } = AuthenticationFake;
  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage() {
    TestBed.configureTestingModule({ providers: [provideAccessFakes()] });
    TestBed.createComponent(ConfirmIdentityPage, {
      bindings: [inputBinding('returnTo', () => '/wheels/purchase/bag')],
    });
    const router = TestBed.inject(Router);
    return { fake: TestBed.inject(AuthenticationFake), url: () => router.url };
  }
});
