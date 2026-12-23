import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { Invoice } from '@marketplace/entities/invoice/model';
import { invoiceMother } from '@marketplace/entities/invoice/testing';
import { provideInvoicesFakes } from '@marketplace/orders/invoices/testing';
import { InvoicePage } from './invoice-page';

describe(InvoicePage, () => {
  it('prints the paper, and names the file after it', async () => {
    const { printed } = openPage({ status: 'paid' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Print, or save as PDF' }),
    );

    expect(printed).toEqual(['Invoice R-7']);
  });

  it('says until when it has to be paid', async () => {
    openPage({ status: 'open', dueAt: '2099-02-15T10:00:00Z' });

    expect(
      await screen.findByText('Please pay €120 by Feb 15, 2099.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says that it is too late, also before anybody marked it', async () => {
    openPage({ status: 'open', dueAt: '2020-02-15T10:00:00Z' });

    expect(await screen.findByText(/should have been paid/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  function openPage(changes: Partial<Invoice>) {
    const printed: string[] = [];
    TestBed.configureTestingModule({
      providers: [
        provideInvoicesFakes({
          invoices: [
            invoiceMother.build({
              id: 'demo:4',
              number: 'R-7',
              total: { amount: 120, currency: 'EUR' },
              ...changes,
            }),
          ],
        }),
        provideRouter([]),
        {
          provide: DocumentPrinter,
          useValue: {
            print: (_, name) => printed.push(name),
          } satisfies Pick<DocumentPrinter, 'print'>,
        },
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:4' })) },
        },
      ],
    });
    TestBed.createComponent(InvoicePage);
    return { printed };
  }
});
