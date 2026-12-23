import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import {
  PayablesSeed,
  providePayablesFakes,
} from '@marketplace/finance/payables/testing';
import { BillsDueWidget } from '../bills-due-widget/bills-due-widget';

const invoicesInTest = (
  ['open', 'open', 'open', 'overdue', 'overdue', 'draft'] as const
).map((status, index) =>
  invoiceMother.build({
    id: `demo:${index + 1}`,
    status,
    total: { amount: 100, currency: 'EUR' },
  }),
);

describe(BillsDueWidget, () => {
  it('starts with the largest', async () => {
    mountBillsDue();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Not yet due');
  });

  it('disappears when there is nothing to show', async () => {
    mountBillsDue({ seed: { invoices: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no bills');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBillsDue({ seed: { invoices: [] } });

    const words = await screen.findByText('There are no bills');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBillsDue({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBillsDue({
    seed = { invoices: invoicesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PayablesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePayablesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(InvoiceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BillsDueWidget);
    return repository;
  }
});
