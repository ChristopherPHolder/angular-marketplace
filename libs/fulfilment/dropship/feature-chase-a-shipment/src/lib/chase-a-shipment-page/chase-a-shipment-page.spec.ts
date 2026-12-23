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
import { provideDropshipFakes } from '@marketplace/fulfilment/dropship/testing';
import { ChaseAShipmentPage } from '../chase-a-shipment-page/chase-a-shipment-page';

describe(ChaseAShipmentPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Order number': 'Harbour',
      'How urgent': 'Polite reminder',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the reminder' }),
    );

    expect(await screen.findByText('The supplier is reminded.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'fulfilment/dropship/chase-a-shipment', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the reminder' }),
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
      'Order number': 'Harbour',
      'How urgent': 'Polite reminder',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the reminder' }),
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
        provideDropshipFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ChaseAShipmentPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
