import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { invoiceMother } from '@marketplace/entities/invoice/testing';
import { screen } from '@testing-library/dom';
import { InvoiceCard } from './invoice-card/invoice-card';
import { InvoiceLabel } from './invoice-label/invoice-label';
import { InvoiceRow } from './invoice-row/invoice-row';
import { InvoiceTile } from './invoice-tile/invoice-tile';
import { provideRouter } from '@angular/router';

describe('the views of an invoice', () => {
  it('shows a card with a link to it', async () => {
    mount(InvoiceCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', InvoiceRow],
    ['tile', InvoiceTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(InvoiceLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const invoice = invoiceMother.build({
    ...{ id: 'demo:1', number: 'Comet', status: 'draft' },

    total: { amount: 120, currency: 'EUR' },
    issuedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('invoice', () => invoice)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
