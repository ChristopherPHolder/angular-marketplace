import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCarrierRepositoryFake } from '@marketplace/entities/carrier/testing';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { FreightAuditStore } from './freight-audit-store';

describe(FreightAuditStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(invoiceMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'open', label: 'Open again' });
    expect(store.steps(invoiceMother.build({ status: 'paid' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, invoiceFake } = createStore();
    const invoice = invoiceMother.build({ status: 'draft' });
    invoiceFake.setInvoices([invoice]);

    await expect(store.move(invoice, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(invoiceFake.getInvoices()).toMatchObject([{ status: 'open' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'dispute-a-surcharge',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'shipping-desk/freight-audit/dispute-a-surcharge',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/shipping-desk/freight-audit/set-audit-rules';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-audit-rules'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-audit-rules', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideInvoiceRepositoryFake(),
        provideCarrierRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FreightAuditStore),
      api: TestBed.inject(ApiClientFake),
      invoiceFake: TestBed.inject(InvoiceRepositoryFake),
    };
  }
});
