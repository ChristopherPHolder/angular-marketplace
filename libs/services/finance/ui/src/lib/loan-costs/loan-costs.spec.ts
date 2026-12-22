import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { RepaymentWay, repay } from '@marketplace/services/finance/util';
import { LoanCosts } from './loan-costs';

describe(LoanCosts, () => {
  it('names the payment, the interest and everything together', async () => {
    const { valueOf } = await mountCosts('equal');

    expect(valueOf('A month')).toBe('€1,032.80');
    expect(valueOf('You borrow')).toBe('€12,000');
    expect(valueOf('Interest')).toBe('€393.58');
    expect(valueOf('Real interest a year')).toBe('6.17%');
    expect(valueOf('You pay back')).toBe('€12,393.58');
    expect(screen.queryByText('The last payment')).toBeNull();
  });

  it('warns of a last payment that is larger than the others', async () => {
    const { valueOf } = await mountCosts('last-large');

    expect(valueOf('The last payment')).toBe('€4,340.94');
  });

  it('does not call it every month when it gets less', async () => {
    const { valueOf } = await mountCosts('falling');

    expect(valueOf('The first month')).toBe('€1,060');
  });

  async function mountCosts(way: RepaymentWay) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    const payments = repay(
      { amount: 12_000, months: 12, interest: 6 },
      { way },
    );
    TestBed.createComponent(LoanCosts, {
      bindings: [
        inputBinding('payments', () => payments),
        inputBinding('effectiveInterest', () => 6.17),
      ],
    });
    await screen.findByText('You borrow');
    return {
      valueOf: (label: string) =>
        screen.getByText(label).nextElementSibling?.textContent,
    };
  }
});
