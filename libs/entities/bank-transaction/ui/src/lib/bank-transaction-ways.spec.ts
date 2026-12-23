import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { bankTransactionMother } from '@marketplace/entities/bank-transaction/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { BankTransactionInspector } from './bank-transaction-inspector/bank-transaction-inspector';
import { BankTransactionWays } from './bank-transaction-ways/bank-transaction-ways';

describe('ways of looking at bank movements', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = bankTransactionMother.list(3);
    const fixture = TestBed.createComponent(BankTransactionWays, {
      bindings: [inputBinding('bankTransactions', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(BankTransactionInspector, {
      bindings: [
        inputBinding('bankTransaction', () => bankTransactionMother.build()),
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
