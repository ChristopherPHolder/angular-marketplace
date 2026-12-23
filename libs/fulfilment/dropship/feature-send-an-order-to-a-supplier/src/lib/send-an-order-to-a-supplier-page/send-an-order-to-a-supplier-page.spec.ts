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
import { SendAnOrderToASupplierPage } from '../send-an-order-to-a-supplier-page/send-an-order-to-a-supplier-page';

describe(SendAnOrderToASupplierPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Order' });
    await fillInForm({ 'Order number': 'Harbour', 'Supplier name': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Terms' });
    await fillInForm({ 'Ship no later than': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it' }),
    );

    expect(
      await screen.findByText('The supplier has the order.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'fulfilment/dropship/send-an-order-to-a-supplier',
          about: 'demo:4',
        },
      },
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
    await screen.findByRole('heading', { name: 'Order' });
    await fillInForm({ 'Order number': 'Harbour', 'Supplier name': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Terms' });
    await fillInForm({ 'Ship no later than': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Order' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Order' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Order' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Order' });
    await fillInForm({ 'Order number': 'Harbour', 'Supplier name': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Terms' });
    await fillInForm({ 'Ship no later than': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it' }),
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
    TestBed.createComponent(SendAnOrderToASupplierPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
