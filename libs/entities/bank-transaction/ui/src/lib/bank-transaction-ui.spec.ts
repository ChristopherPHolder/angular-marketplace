import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { bankTransactionMother } from '@marketplace/entities/bank-transaction/testing';
import { screen } from '@testing-library/dom';
import { BankTransactionCard } from './bank-transaction-card/bank-transaction-card';
import { BankTransactionHighlight } from './bank-transaction-highlight/bank-transaction-highlight';
import { BankTransactionLabel } from './bank-transaction-label/bank-transaction-label';
import { BankTransactionRow } from './bank-transaction-row/bank-transaction-row';
import { BankTransactionTile } from './bank-transaction-tile/bank-transaction-tile';
import { provideRouter } from '@angular/router';

describe('the views of a bank movement', () => {
  it('shows a card with a link to it', async () => {
    mount(BankTransactionCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('To match').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', BankTransactionRow],
    ['tile', BankTransactionTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(BankTransactionLabel);

    expect(await screen.findByText('To match')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const bankTransaction = bankTransactionMother.build({
    ...{ id: 'demo:1', counterparty: 'Comet', status: 'new' },

    amount: { amount: 120, currency: 'EUR' },
    bookedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('bankTransaction', () => bankTransaction),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
