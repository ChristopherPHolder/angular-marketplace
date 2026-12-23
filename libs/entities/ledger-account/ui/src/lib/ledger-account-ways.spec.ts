import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ledgerAccountMother } from '@marketplace/entities/ledger-account/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { LedgerAccountInspector } from './ledger-account-inspector/ledger-account-inspector';
import { LedgerAccountWays } from './ledger-account-ways/ledger-account-ways';

describe('ways of looking at accounts in the books', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = ledgerAccountMother.list(3);
    const fixture = TestBed.createComponent(LedgerAccountWays, {
      bindings: [inputBinding('ledgerAccounts', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(7);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(LedgerAccountInspector, {
      bindings: [
        inputBinding('ledgerAccount', () => ledgerAccountMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(4);
  });
});
