import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSupplierPortalFakes } from '@marketplace/sourcing/supplier-portal/testing';
import { ConfirmABuyerOrderPage } from '../confirm-a-buyer-order-page/confirm-a-buyer-order-page';

describe(ConfirmABuyerOrderPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Order number': 'Harbour',
      'Can you deliver it all?': 'Yes',
      'Delivery date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm it' }),
    );

    expect(
      await screen.findByText('Confirmed. The buyer is told.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/supplier-portal/confirm-a-buyer-order' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm it' }),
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
      'Can you deliver it all?': 'Yes',
      'Delivery date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm it' }),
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
        provideSupplierPortalFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ConfirmABuyerOrderPage);
    return api;
  }
});
