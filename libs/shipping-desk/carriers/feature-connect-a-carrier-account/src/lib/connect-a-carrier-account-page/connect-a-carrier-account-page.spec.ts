import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCarriersFakes } from '@marketplace/shipping-desk/carriers/testing';
import { ConnectACarrierAccountPage } from '../connect-a-carrier-account-page/connect-a-carrier-account-page';

describe(ConnectACarrierAccountPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Carrier name': 'Harbour',
      'Account number': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Connect' }),
    );

    expect(
      await screen.findByText('We test the connection and tell you.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'shipping-desk/carriers/connect-a-carrier-account' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Connect' }),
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
      'Carrier name': 'Harbour',
      'Account number': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Connect' }),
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
        provideCarriersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ConnectACarrierAccountPage);
    return api;
  }
});
