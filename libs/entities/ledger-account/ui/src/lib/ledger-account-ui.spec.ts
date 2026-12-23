import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ledgerAccountMother } from '@marketplace/entities/ledger-account/testing';
import { screen } from '@testing-library/dom';
import { LedgerAccountCard } from './ledger-account-card/ledger-account-card';
import { LedgerAccountLabel } from './ledger-account-label/ledger-account-label';
import { LedgerAccountRow } from './ledger-account-row/ledger-account-row';
import { provideRouter } from '@angular/router';

describe('the views of an account in the books', () => {
  it('shows a card with a link to it', async () => {
    mount(LedgerAccountCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Locked').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', LedgerAccountRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(LedgerAccountLabel);

    expect(await screen.findByText('Locked')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(LedgerAccountCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-ledger-account-label')).toBeNull();
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const ledgerAccount = ledgerAccountMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'locked' },
    ...(isUsual && { status: 'open' }),
    balance: { amount: 120, currency: 'EUR' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('ledgerAccount', () => ledgerAccount),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
