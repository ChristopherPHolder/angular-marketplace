import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ledgerEntryMother } from '@marketplace/entities/ledger-entry/testing';
import { screen } from '@testing-library/dom';
import { LedgerEntryCard } from './ledger-entry-card/ledger-entry-card';
import { LedgerEntryLabel } from './ledger-entry-label/ledger-entry-label';
import { LedgerEntryRow } from './ledger-entry-row/ledger-entry-row';
import { provideRouter } from '@angular/router';

describe('the views of an entry', () => {
  it('shows a card with a link to it', async () => {
    mount(LedgerEntryCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', LedgerEntryRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(LedgerEntryLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(LedgerEntryCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-ledger-entry-label')).toBeNull();
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const ledgerEntry = ledgerEntryMother.build({
    ...{ id: 'demo:1', text: 'Comet', status: 'draft' },
    ...(isUsual && { status: 'posted' }),
    amount: { amount: 120, currency: 'EUR' },
    bookedOn: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('ledgerEntry', () => ledgerEntry)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
