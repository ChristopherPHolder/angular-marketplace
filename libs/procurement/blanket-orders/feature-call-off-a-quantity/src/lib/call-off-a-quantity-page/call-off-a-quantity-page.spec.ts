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
import { provideBlanketOrdersFakes } from '@marketplace/procurement/blanket-orders/testing';
import { CallOffAQuantityPage } from '../call-off-a-quantity-page/call-off-a-quantity-page';

describe(CallOffAQuantityPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Blanket order number': 'Harbour',
      Quantity: 5,
      'Deliver by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Call it off' }),
    );

    expect(
      await screen.findByText('The call is sent to the supplier.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'procurement/blanket-orders/call-off-a-quantity',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Call it off' }),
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
      'Blanket order number': 'Harbour',
      Quantity: 5,
      'Deliver by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Call it off' }),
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
        provideBlanketOrdersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CallOffAQuantityPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
