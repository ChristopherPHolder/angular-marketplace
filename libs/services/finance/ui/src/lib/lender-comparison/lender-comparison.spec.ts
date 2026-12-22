import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { compareLenders } from '@marketplace/services/finance/util';
import { LenderComparison } from './lender-comparison';

describe(LenderComparison, () => {
  it('has the cheapest first, and says so', async () => {
    mountComparison({ amount: 12_000, months: 48 });

    const [first] = await screen.findAllByRole('radio');

    expect(first.closest('label')?.textContent).toMatch(
      /Quarrystone Bank.*Costs the least/s,
    );
  });

  it('remembers who was chosen', async () => {
    const { lender } = mountComparison({ amount: 12_000, months: 48 });

    await userEvent.click(
      await screen.findByRole('radio', { name: /Fairlane Finance/ }),
    );

    expect(lender()).toBe('Fairlane Finance');
  });

  it('says what to change when nobody lends that', async () => {
    mountComparison({ amount: 200, months: 48 });

    expect(
      await screen.findByText('Nobody lends this much for that long'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountComparison(wish: { amount: number; months: number }) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    const lender = signal('');
    const examples = compareLenders(wish);
    TestBed.createComponent(LenderComparison, {
      bindings: [
        inputBinding('examples', () => examples),
        twoWayBinding('lender', lender),
      ],
    });
    return { lender };
  }
});
