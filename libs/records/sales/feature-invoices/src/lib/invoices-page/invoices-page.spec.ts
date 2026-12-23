import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { invoiceTitle } from '@marketplace/entities/invoice/model';
import {
  invoiceMother,
  provideInvoiceRepositoryFake,
  InvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { InvoicesPage } from './invoices-page';

describe(InvoicesPage, () => {
  it('shows what there is', async () => {
    const one = invoiceMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideInvoiceRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(InvoiceRepositoryFake).setInvoices([one]);
    TestBed.createComponent(InvoicesPage);

    expect(
      (await screen.findAllByText(invoiceTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
