import { Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  ContractDocument,
  InspectionSheetDocument,
  InvoiceDocument,
  ReturnLabelDocument,
  StatementDocument,
} from '@marketplace/core/documents/util';
import { Contract } from './contract/contract';
import { InspectionSheet } from './inspection-sheet/inspection-sheet';
import { Invoice } from './invoice/invoice';
import { ReturnLabel } from './return-label/return-label';
import { Statement } from './statement/statement';

const seller = { name: 'Harbour Bikes', address: ['Mill lane 4', '1010 Town'] };
const customer = { name: 'Robin Doe', address: ['Castle road 1'] };
const basics = { number: '1024', date: '2026-12-22', seller, customer };
const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(Invoice, () => {
  it('says who pays what until when', async () => {
    const invoice: InvoiceDocument = {
      ...basics,
      currency: 'EUR',
      pricesIncludeTax: false,
      lines: [
        { label: 'Repair', quantity: 1.5, price: euros(60), taxRate: 20 },
      ],
      paid: euros(8),
      due: '2027-01-05',
    };

    const page = await mountDocument(Invoice, invoice);

    screen.getByRole('heading', { name: 'Invoice' });
    expect(page.textContent).toContain('Robin Doe');
    expect(page.textContent).toContain('Pay byJan 5, 2027');
    expect(page.textContent).toContain('Tax 20%€18');
    expect(page.textContent).toContain('Still to pay€100');
  });
});

describe(Statement, () => {
  it('ends with what is left', async () => {
    const statement: StatementDocument = {
      ...basics,
      from: '2026-12-01',
      to: '2026-12-31',
      opening: euros(100),
      entries: [{ date: '2026-12-03', label: 'Payout', amount: euros(-40) }],
    };

    await mountDocument(Statement, statement);

    const rows = screen.getAllByRole('row').map((row) => row.textContent);
    expect(rows.at(-1)).toContain('At the end');
    expect(rows.at(-1)).toContain('€60');
  });
});

describe(Contract, () => {
  it('has a line to sign for everybody', async () => {
    const contract: ContractDocument = {
      ...basics,
      title: 'Rental agreement',
      clauses: [{ title: 'Rent', text: 'Paid on the first of the month.' }],
      signatures: ['Landlord', 'Tenant'],
    };

    const page = await mountDocument(Contract, contract);

    screen.getByRole('heading', { name: 'Rental agreement' });
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(
      page.querySelector('core-document-signatures')?.children,
    ).toHaveLength(2);
  });

  it('keeps the line empty of those who haven’t signed yet', async () => {
    await mountDocument(Contract, {
      ...basics,
      title: 'Rental agreement',
      clauses: [],
      signatures: ['Landlord', 'Tenant'],
      signed: [
        {
          role: 'Tenant',
          name: 'Robin Doe',
          place: 'Eastmere',
          date: '2026-12-22',
        },
      ],
    });

    expect(screen.getByText(/^Landlord/).textContent).toContain(
      'place and date',
    );
    expect(screen.getByText(/^Tenant/).textContent).toMatch(
      /Robin Doe, Eastmere,\s+Dec 22, 2026/,
    );
  });
});

describe(InspectionSheet, () => {
  it('leaves boxes empty for what nobody looked at yet', async () => {
    const sheet: InspectionSheetDocument = {
      ...basics,
      subject: 'City bike, blue',
      groups: [
        {
          title: 'Safety',
          points: [{ label: 'Brakes', result: 'worn' }, { label: 'Lights' }],
        },
      ],
      signatures: ['Inspector'],
    };

    await mountDocument(InspectionSheet, sheet);

    expect(boxesOf('Brakes')).toEqual(['No', 'Yes', 'No']);
    expect(boxesOf('Lights')).toEqual(['No', 'No', 'No']);
  });

  function boxesOf(point: string) {
    const row = screen.getByRole('rowheader', { name: point }).closest('tr');
    return Array.from(row?.querySelectorAll('[role=img]') ?? [], (box) =>
      box.getAttribute('aria-label'),
    );
  }
});

describe(ReturnLabel, () => {
  it('is a label with a barcode, and a slip for inside', async () => {
    const label: ReturnLabelDocument = {
      sender: customer,
      receiver: seller,
      service: 'Return',
      trackingCode: 'RT-1024-AB',
      order: '1024',
      sendBefore: '2027-01-05',
      reason: 'Too small',
    };

    const page = await mountDocument(ReturnLabel, label);

    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(page.querySelectorAll('svg rect').length).toBeGreaterThan(30);
    expect(page.textContent).toContain('ReasonToo small');
  });
});

async function mountDocument<T>(component: Type<unknown>, document: T) {
  const { nativeElement } = TestBed.createComponent(component, {
    bindings: [inputBinding('document', () => document)],
  });
  const page: HTMLElement = nativeElement;
  // There is an empty heading for a moment, before Angular fills it in.
  await expect.poll(() => page.querySelector('h1')?.textContent).toBeTruthy();
  return page;
}
