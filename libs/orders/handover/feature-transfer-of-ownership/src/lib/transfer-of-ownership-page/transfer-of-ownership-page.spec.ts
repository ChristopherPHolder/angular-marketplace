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
import { orderMother } from '@marketplace/entities/order/testing';
import { provideHandoverFakes } from '@marketplace/orders/handover/testing';
import { TransferOfOwnershipPage } from './transfer-of-ownership-page';

describe(TransferOfOwnershipPage, () => {
  it('writes the paper with the name of the new owner', async () => {
    openPage('demo:4');
    await fillIn();
    await press('Write the paper');

    expect(
      await screen.findByText(
        'Milo Hart gives Oak table to Ada Buyer, who owns it from the day below.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([
      {
        body: {
          kind: 'orders/handover/transfer-of-ownership',
          about: 'demo:4',
          answers: { name: 'Ada Buyer', day: '2026-12-22' },
        },
      },
    ]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage('demo:4');
    TestBed.inject(ApiClientFake).fail('POST', 'markets/wheels/requests', 503);
    await fillIn();
    await press('Write the paper');

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Ada Buyer')).toBeInstanceOf(HTMLElement);
  });

  it('asks for the order when it comes without one', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Which order is it about?' }),
    ).toBeInstanceOf(HTMLElement);
  });

  async function fillIn() {
    await screen.findByRole('textbox', { name: 'Full name' });
    await fillInForm({ 'Full name': 'Ada Buyer', Address: 'Quay 3' });
    await press('Continue');
    await screen.findByRole('heading', { name: 'Handover' });
    await fillInForm({ 'Day of the handover': '2026-12-22' });
    await press('Continue');
  }

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage(orderId?: string) {
    const [line] = orderMother.build().lines;
    TestBed.configureTestingModule({
      providers: [
        provideHandoverFakes({
          orders: [
            orderMother.build({
              id: 'demo:4',
              status: 'delivered',
              sellerName: 'Milo Hart',
              lines: [{ ...line, listingName: 'Oak table' }],
            }),
          ],
        }),
        provideApiClientFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(TransferOfOwnershipPage, {
      bindings: [inputBinding('orderId', () => orderId)],
    });
  }
});
