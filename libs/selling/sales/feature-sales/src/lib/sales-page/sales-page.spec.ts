import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FileSaver } from '@marketplace/core/documents/util';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideSalesFakes } from '@marketplace/selling/sales/testing';
import { SalesPage } from './sales-page';

const line = (listingId: string, listingName: string, quantity: number) => ({
  listingId,
  listingName,
  quantity,
  price: { amount: 40, currency: 'EUR' },
});
const first = orderMother.build({
  id: 'demo:1',
  number: 'A-1',
  status: 'paid',
  deliveryMode: 'parcel',
  lines: [line('demo:7', 'Lamp', 2)],
});
const second = orderMother.build({
  id: 'demo:2',
  number: 'A-2',
  status: 'paid',
  deliveryMode: 'parcel',
  lines: [line('demo:7', 'Lamp', 1), line('demo:8', 'Chair', 1)],
});

describe(SalesPage, () => {
  it('says how many there are to pack', async () => {
    openPage([first, second, { ...first, id: 'demo:3', status: 'shipped' }]);

    expect(
      await screen.findByRole('button', { name: 'To pack 2' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('makes one pick list for several orders', async () => {
    openPage([first, second]);
    await chooseAll();

    const lamp = within(await screen.findByRole('row', { name: /Lamp A-1/ }));

    expect(lamp.getByText('3')).toBeInstanceOf(HTMLElement);
    expect(lamp.getByText('A-2 × 1')).toBeInstanceOf(HTMLElement);
  });

  it('starts packing all of them at once', async () => {
    const { fake } = openPage([first, second]);
    await chooseAll();

    await userEvent.click(
      await screen.findByRole('button', { name: /Start packing/ }),
    );

    await expect
      .poll(() => fake.getOrders().map(({ status }) => status))
      .toEqual(['preparing', 'preparing']);
  });

  it('saves them for a spreadsheet, a line for each thing', async () => {
    const { saver } = openPage([second]);
    await chooseAll();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save as a table' }),
    );

    expect(saver.saved.split('\r\n')).toHaveLength(3);
    expect(saver.saved).toContain('Chair,1,40,EUR');
  });

  async function chooseAll() {
    await screen.findAllByRole('link', { name: /^A-/ });
    for (const box of screen.getAllByRole('checkbox', { name: /A-\d/ }))
      await userEvent.click(box);
  }

  function openPage(orders: readonly Order[]) {
    const saver = new SaverFake();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideSalesFakes({ orders }),
        { provide: FileSaver, useValue: saver },
      ],
    });
    TestBed.createComponent(SalesPage);
    return { saver, fake: TestBed.inject(OrderRepositoryFake) };
  }
});

class SaverFake implements Pick<FileSaver, 'saveCsv'> {
  saved = '';

  saveCsv(_name: string, csv: string): void {
    this.saved = csv;
  }
}
