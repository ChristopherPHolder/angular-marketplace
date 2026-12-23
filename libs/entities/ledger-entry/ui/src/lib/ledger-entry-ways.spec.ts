import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ledgerEntryMother } from '@marketplace/entities/ledger-entry/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { LedgerEntryInspector } from './ledger-entry-inspector/ledger-entry-inspector';
import { LedgerEntryWays } from './ledger-entry-ways/ledger-entry-ways';

describe('ways of looking at entries', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = ledgerEntryMother.list(3);
    const fixture = TestBed.createComponent(LedgerEntryWays, {
      bindings: [inputBinding('ledgerEntries', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(LedgerEntryInspector, {
      bindings: [
        inputBinding('ledgerEntry', () => ledgerEntryMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
