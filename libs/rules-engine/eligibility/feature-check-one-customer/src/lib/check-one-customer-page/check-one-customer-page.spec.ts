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
import { provideEligibilityFakes } from '@marketplace/rules-engine/eligibility/testing';
import { CheckOneCustomerPage } from '../check-one-customer-page/check-one-customer-page';

describe(CheckOneCustomerPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'E-mail of the customer': 'Harbour',
      Offer: 'Pay later',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Check' }));

    expect(
      await screen.findByText('These are the rules that applied.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'rules-engine/eligibility/check-one-customer',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Check' }));

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'E-mail of the customer': 'Harbour',
      Offer: 'Pay later',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Check' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideEligibilityFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CheckOneCustomerPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
