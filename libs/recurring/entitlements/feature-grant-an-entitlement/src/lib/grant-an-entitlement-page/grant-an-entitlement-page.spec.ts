import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideEntitlementsFakes } from '@marketplace/recurring/entitlements/testing';
import { GrantAnEntitlementPage } from '../grant-an-entitlement-page/grant-an-entitlement-page';

describe(GrantAnEntitlementPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Person’s e-mail': 'ada@harbour.example',
      'What may they use?': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant access' }),
    );

    expect(await screen.findByText('Access is granted.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'recurring/entitlements/grant-an-entitlement',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant access' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Person’s e-mail': 'ada@harbour.example',
      'What may they use?': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Grant access' }),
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
        provideEntitlementsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(GrantAnEntitlementPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
