import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { ReceivablesStore } from './receivables-store';

describe(ReceivablesStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(invoiceMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'cancelled', label: 'Cancel', isFinal: true });
    expect(store.steps(invoiceMother.build({ status: 'paid' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, invoiceFake } = createStore();
    const invoice = invoiceMother.build({ status: 'draft' });
    invoiceFake.setInvoices([invoice]);

    await expect(store.move(invoice, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(invoiceFake.getInvoices()).toMatchObject([{ status: 'cancelled' }]);
  });

  it('loads again when it hears something', async () => {
    const { store, invoiceFake } = createStore();
    invoiceFake.setInvoices(invoiceMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    invoiceFake.setInvoices(invoiceMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'sale.settled',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideInvoiceRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReceivablesStore),
      invoiceFake: TestBed.inject(InvoiceRepositoryFake),
    };
  }
});
