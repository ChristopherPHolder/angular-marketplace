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
import { provideStoreFulfilmentFakes } from '@marketplace/fulfilment/store-fulfilment/testing';
import { HandOverToACourierPage } from '../hand-over-to-a-courier-page/hand-over-to-a-courier-page';

describe(HandOverToACourierPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Order number': 'Harbour',
      'Courier name': 'Harbour',
      'Parcels handed over': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm handover' }),
    );

    expect(await screen.findByText('The parcel is on its way.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'fulfilment/store-fulfilment/hand-over-to-a-courier',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm handover' }),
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
      'Courier name': 'Harbour',
      'Parcels handed over': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm handover' }),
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
        provideStoreFulfilmentFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(HandOverToACourierPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
