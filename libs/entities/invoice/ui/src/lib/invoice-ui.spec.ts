import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { invoiceMother } from '@marketplace/entities/invoice/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { InvoiceCard } from './invoice-card/invoice-card';
import { InvoiceHeader } from './invoice-header/invoice-header';
import { InvoiceHoverCard } from './invoice-hover-card/invoice-hover-card';
import { InvoiceLabel } from './invoice-label/invoice-label';
import { InvoicePicker } from './invoice-picker/invoice-picker';
import { InvoiceRow } from './invoice-row/invoice-row';
import { InvoiceSkeleton } from './invoice-skeleton/invoice-skeleton';
import { InvoiceSummary } from './invoice-summary/invoice-summary';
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

  it('is the heading of its page', async () => {
    mount(InvoiceHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(InvoiceLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(InvoiceSummary);

    expect((await screen.findAllByText('Issued')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(InvoiceHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const invoices = [
      invoiceMother.build({ id: 'demo:1', number: 'Comet', status: 'draft' }),
      invoiceMother.build({ id: 'demo:2', number: 'Zephyr', status: 'draft' }),
    ];
    TestBed.createComponent(InvoicePicker, {
      bindings: [
        inputBinding('invoices', () => invoices),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(InvoiceSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading invoices');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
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
