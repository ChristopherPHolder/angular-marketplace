import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAccessFakes } from '@marketplace/account/access/testing';
import {
  AuthenticationFake,
  CompaniesFake,
} from '@marketplace/core/authentication/testing';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  NotificationPreferencesFake,
  provideNotificationPreferencesFake,
} from '@marketplace/core/notifications/testing';
import { RegisterPage } from './register-page';

describe(RegisterPage, () => {
  it('opens an account with the code from the e-mail', async () => {
    const { fake, url } = openPage();

    await fillInForm({ ...RUNE, 'I agree to the terms': true });
    await press('Create my account');
    await userEvent.type(await screen.findByLabelText(/six digits/), CODE);

    await expect.poll(url).toBe('/wheels/purchase/bag');
    // What they agreed to is theirs; the backend asks for these three.
    expect(fake.getRegistered()).toEqual([
      {
        name: 'Rune Hale',
        email: 'rune@mail.invalid',
        password: 'blue kettle song',
      },
    ]);
  });

  it('wants a password that is long enough', async () => {
    const { fake } = openPage();

    await fillInForm({
      ...RUNE,
      Password: 'short',
      'I agree to the terms': true,
    });
    await press('Create my account');

    await screen.findByText('Some answers need another look');
    expect(fake.getRegistered()).toEqual([]);
  });

  it('opens a shop as well where every account has one', async () => {
    const { companies, url } = openPage({
      selling: { shops: { review: false, withAccount: true } },
    });
    companies.setCompanies([]);

    await fillInForm({
      'User name': 'Rune Hale',
      'E-mail address': RUNE['E-mail address'],
      Phone: '555 0100',
      Password: RUNE.Password,
      'Kind of account': 'Private',
      'I agree to the terms': true,
    });
    await press('Create my account');
    await userEvent.type(await screen.findByLabelText(/six digits/), CODE);

    await expect.poll(url).toBe('/wheels/purchase/bag');
    expect(companies.getCurrent()).toMatchObject({ name: 'Rune Hale' });
  });

  it('asks about news where a market has some, and keeps the answer', async () => {
    const { preferences, url } = openPage({
      rules: { 'account/access': { asksForNews: true } },
    });

    await fillInForm({
      ...RUNE,
      'I agree to the terms': true,
      'I would like news and offers by e-mail': true,
    });
    await press('Create my account');
    await userEvent.type(await screen.findByLabelText(/six digits/), CODE);

    await expect.poll(url).toBe('/wheels/purchase/bag');
    expect(preferences.current().channels.news).toEqual(['screen', 'email']);
  });

  it('sends no news to who didn’t ask for it', async () => {
    const { preferences, url } = openPage({
      rules: { 'account/access': { asksForNews: true } },
    });

    await fillInForm({ ...RUNE, 'I agree to the terms': true });
    await press('Create my account');
    await userEvent.type(await screen.findByLabelText(/six digits/), CODE);

    await expect.poll(url).toBe('/wheels/purchase/bag');
    expect(preferences.current().channels.news).toEqual(['screen']);
  });

  it('leads to the terms before somebody agrees to them', async () => {
    openPage({ rules: { 'account/access': { termsAt: 'help/terms' } } });

    const link = await screen.findByRole('link', { name: 'Read it first' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/help/terms');
    expect(link.getAttribute('target')).toBe('_blank');
  });

  const RUNE = {
    'Full name': 'Rune Hale',
    'E-mail address': 'rune@mail.invalid',
    Password: 'blue kettle song',
  };

  const { CODE } = AuthenticationFake;
  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage(configuration?: Partial<MarketConfiguration>) {
    TestBed.configureTestingModule({
      providers: [
        provideAccessFakes(configuration),
        provideNotificationPreferencesFake(),
      ],
    });
    TestBed.createComponent(RegisterPage, {
      bindings: [inputBinding('returnTo', () => '/wheels/purchase/bag')],
    });
    const router = TestBed.inject(Router);
    return {
      fake: TestBed.inject(AuthenticationFake),
      preferences: TestBed.inject(NotificationPreferencesFake),
      companies: TestBed.inject(CompaniesFake),
      url: () => router.url,
    };
  }
});
