import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { invoiceTitle } from '@marketplace/entities/invoice/model';
import {
  invoiceMother,
  provideInvoiceRepositoryFake,
  InvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { InvoiceRecordPage } from './invoice-record-page';

describe(InvoiceRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = invoiceMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideInvoiceRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(InvoiceRepositoryFake).setInvoices([one]);
    TestBed.createComponent(InvoiceRecordPage);

    expect(
      (await screen.findAllByText(invoiceTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
