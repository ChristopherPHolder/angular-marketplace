import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { repay } from '@marketplace/services/finance/util';
import { RepaymentSchedule } from './repayment-schedule';

describe(RepaymentSchedule, () => {
  it('opens a year to its months, and closes it again', async () => {
    mountSchedule();
    const second = await screen.findByRole('button', { name: 'Year 2' });

    await userEvent.click(second);
    expect(getMonths()).toEqual(['Month 13', 'Month 14', 'Month 15']);

    await userEvent.click(second);
    expect(getMonths()).toEqual([]);
  });

  it('starts in the year somebody is in, with the days', async () => {
    mountSchedule({ start: '2026-01-31', paid: 13 });

    expect(
      await screen.findByRole('rowheader', { name: /Feb 28, 2027/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('button', { name: 'Year 2' }).ariaExpanded).toBe(
      'true',
    );
    expect(screen.getAllByRole('img', { name: 'Paid' })).toHaveLength(1);
  });

  const getMonths = () =>
    screen
      .queryAllByRole('rowheader', { name: /Month/ })
      .map(({ textContent }) => textContent?.trim());

  function mountSchedule({
    start = undefined as string | undefined,
    paid = 0,
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    const payments = repay({ amount: 1500, months: 15, interest: 0 });
    TestBed.createComponent(RepaymentSchedule, {
      bindings: [
        inputBinding('payments', () => payments),
        inputBinding('start', () => start),
        inputBinding('paid', () => paid),
      ],
    });
  }
});
