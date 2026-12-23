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
import { provideOrderConversionFakes } from '@marketplace/quoting/order-conversion/testing';
import { ConvertToAnOrderPage } from '../convert-to-an-order-page/convert-to-an-order-page';

describe(ConvertToAnOrderPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Quote number': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the order' }),
    );

    expect(await screen.findByText('The order is created.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'quoting/order-conversion/convert-to-an-order',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the order' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Quote number': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the order' }),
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
        provideOrderConversionFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ConvertToAnOrderPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
