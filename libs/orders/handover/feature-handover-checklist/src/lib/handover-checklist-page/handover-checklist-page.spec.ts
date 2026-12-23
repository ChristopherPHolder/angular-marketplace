import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideUploadsFake } from '@marketplace/core/media/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideHandoverFakes } from '@marketplace/orders/handover/testing';
import { HANDOVER_POINTS } from '@marketplace/orders/handover/util';
import { HandoverChecklistPage } from './handover-checklist-page';

const points = HANDOVER_POINTS.flatMap((group) => group.points);

describe(HandoverChecklistPage, () => {
  it('is theirs once both looked at everything and signed', async () => {
    openPage();
    await answerAll('Fine');
    await readMeter('42 180');
    await userEvent.click(
      screen.getByRole('button', { name: 'Write it down' }),
    );
    expect(await screen.findByText('42 180')).toBeInstanceOf(HTMLElement);
    await sign('Milo Hart');
    await sign('Ada Buyer');
    await userEvent.click(
      await screen.findByRole('button', { name: 'We agree' }),
    );

    expect(await screen.findByText('It is yours now')).toBeInstanceOf(
      HTMLElement,
    );
    expect(TestBed.inject(OrderRepositoryFake).getOrders()).toMatchObject([
      { status: 'delivered' },
    ]);
    expect(TestBed.inject(ApiClientFake).writes).toMatchObject([
      { body: { kind: 'orders/handover/handover-checklist', about: 'demo:4' } },
    ]);
    // The paper of the day has the meter on it.
    expect(screen.getByText('42 180')).toBeInstanceOf(HTMLElement);
  });

  it('wants words for what is wrong before anybody signs', async () => {
    openPage();
    await answerAll('Not fine');

    expect(
      await screen.findByText('Write down what isn’t the way it should be'),
    ).toBeInstanceOf(HTMLElement);
    await userEvent.type(
      screen.getByRole('textbox', { name: 'What do you see, and where?' }),
      'Scratch on the left door',
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Add it to the list' }),
    );

    expect(
      await screen.findByText('The seller still has to sign'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Scratch on the left door')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can’t be signed while the seller still gets it ready', async () => {
    openPage({ status: 'preparing' });

    await screen.findByText(
      'The seller still gets it ready. Fill the list in on the day you meet.',
    );

    expect(screen.queryByRole('button', { name: 'We agree' })).toBeNull();
  });

  it('asks what they pick up when it comes without an order', async () => {
    openPage({}, {});

    expect(
      await screen.findByRole('heading', { name: 'Which order is it about?' }),
    ).toBeInstanceOf(HTMLElement);
  });

  async function answerAll(answer: string) {
    await screen.findByRole('radiogroup', { name: points[0].label });
    for (const { label } of points) {
      await userEvent.click(
        within(screen.getByRole('radiogroup', { name: label })).getByRole(
          'radio',
          { name: answer },
        ),
      );
    }
  }

  async function readMeter(value: string) {
    await userEvent.type(
      screen.getByRole('textbox', { name: 'It says' }),
      value,
    );
  }

  /** By name, for whoever can't draw. */
  async function sign(name: string) {
    const pad = screen.getByRole('group', { name });
    await userEvent.type(within(pad).getByRole('textbox'), name);
    await userEvent.tab();
  }

  function openPage(
    changes: Partial<Order> = {},
    { orderId }: { orderId?: string } = { orderId: 'demo:4' },
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideHandoverFakes({
          orders: [
            orderMother.build({
              id: 'demo:4',
              status: 'ready',
              deliveryMode: 'pickup',
              sellerName: 'Milo Hart',
              buyerName: 'Ada Buyer',
              ...changes,
            }),
          ],
        }),
        provideActionsFake(),
        provideApiClientFake(),
        provideUploadsFake(),
        provideBrowserStorageFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(HandoverChecklistPage, {
      bindings: [inputBinding('orderId', () => orderId)],
    });
  }
});
