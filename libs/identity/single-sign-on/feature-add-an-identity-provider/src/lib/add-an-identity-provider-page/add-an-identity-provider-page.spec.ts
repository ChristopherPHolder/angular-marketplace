import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSingleSignOnFakes } from '@marketplace/identity/single-sign-on/testing';
import { AddAnIdentityProviderPage } from '../add-an-identity-provider-page/add-an-identity-provider-page';

describe(AddAnIdentityProviderPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Provider' });
    await fillInForm({
      Company: 'Harbour',
      Protocol: 'OpenID Connect',
      'Metadata address': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Rules' });
    await fillInForm({ 'Email domain': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(
      await screen.findByText(
        'The provider is added. Test it with one account first.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'identity/single-sign-on/add-an-identity-provider' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Provider' });
    await fillInForm({
      Company: 'Harbour',
      Protocol: 'OpenID Connect',
      'Metadata address': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Rules' });
    await fillInForm({ 'Email domain': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Provider' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Provider' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Provider' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Provider' });
    await fillInForm({
      Company: 'Harbour',
      Protocol: 'OpenID Connect',
      'Metadata address': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Rules' });
    await fillInForm({ 'Email domain': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideSingleSignOnFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddAnIdentityProviderPage);
    return api;
  }
});
