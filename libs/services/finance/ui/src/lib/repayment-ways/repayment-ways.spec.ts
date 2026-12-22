import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { RepaymentWay } from '@marketplace/services/finance/util';
import { RepaymentWays } from './repayment-ways';

describe(RepaymentWays, () => {
  it('says what each way costs', async () => {
    mountWays();

    const large = await screen.findByRole('radio', {
      name: /a lot at the end/,
    });

    expect(large.closest('label')?.textContent).toMatch(
      /First.*€740\.96.*Last.*€4,340\.94.*Interest.*€491\.50/s,
    );
  });

  it('chooses one of them', async () => {
    const { way } = mountWays();

    await userEvent.click(
      await screen.findByRole('radio', { name: /Less every month/ }),
    );

    expect(way()).toBe('falling');
  });

  function mountWays() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    const way = signal<RepaymentWay>('equal');
    TestBed.createComponent(RepaymentWays, {
      bindings: [inputBinding('loan', () => LOAN), twoWayBinding('way', way)],
    });
    return { way };
  }
});

const LOAN = { amount: 12_000, months: 12, interest: 6 };
