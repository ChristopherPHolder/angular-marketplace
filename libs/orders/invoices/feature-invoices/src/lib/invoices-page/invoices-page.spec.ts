import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { Invoice } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { provideInvoicesFakes } from '@marketplace/orders/invoices/testing';
import { InvoicesPage } from './invoices-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const invoice = (id: number, changes: Partial<Invoice> = {}) =>
  invoiceMother.build({
    id: `demo:${id}`,
    number: `R-${id}`,
    status: 'paid',
    kind: 'purchase',
    total: euros(120),
    tax: euros(20),
    issuedAt: '2026-02-01T10:00:00Z',
    ...changes,
  });

describe(InvoicesPage, () => {
  it('has a table for every year, added up', async () => {
    openPage([
      invoice(1),
      invoice(2),
      invoice(3, { issuedAt: '2025-06-01T10:00:00Z' }),
    ]);

    const table = await screen.findByRole('table', { name: 'Invoices 2026' });

    expect(within(table).getAllByRole('link')).toHaveLength(2);
    expect(screen.getByText(/€240 in total/)).toBeInstanceOf(HTMLElement);
  });

  it('prints the chosen ones', async () => {
    const { printer } = openPage([invoice(1), invoice(2)]);

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Select R-2' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Print 1' }));

    await expect.poll(() => printer.printed).toEqual(['Invoices 2026: R-2']);
  });

  it('saves a year as a table', async () => {
    const { saver } = openPage([invoice(1), invoice(2)]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save as a table' }),
    );

    expect(saver.saved).toEqual([
      { name: 'Invoices 2026', rows: ['Number', 'R-1', 'R-2'] },
    ]);
  });

  it('can be tried again', async () => {
    const { fake } = openPage([], 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('No invoices yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function openPage(invoices: readonly Invoice[], refusal?: number) {
    const printer = new PrinterFake();
    const saver = new SaverFake();
    TestBed.configureTestingModule({
      providers: [
        provideInvoicesFakes({ invoices }),
        provideRouter([]),
        { provide: DocumentPrinter, useValue: printer },
        { provide: FileSaver, useValue: saver },
      ],
    });
    const fake = TestBed.inject(InvoiceRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(InvoicesPage);
    return { fake, printer, saver };
  }
});

/** Remembers what was on the paper. */
class PrinterFake implements Pick<DocumentPrinter, 'print'> {
  readonly printed: string[] = [];

  print(element: Element, name: string): void {
    const numbers = element.textContent.match(/R-\d+/g) ?? [];
    this.printed.push(`${name}: ${[...new Set(numbers)].join(', ')}`);
  }
}

/** Remembers the first column. */
class SaverFake implements Pick<FileSaver, 'saveCsv'> {
  readonly saved: { name: string; rows: string[] }[] = [];

  saveCsv(name: string, csv: string): void {
    const rows = csv.split('\r\n').map((row) => row.split(',')[0]);
    this.saved.push({ name, rows });
  }
}
