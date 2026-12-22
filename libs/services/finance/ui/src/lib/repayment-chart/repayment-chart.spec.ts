import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { repay } from '@marketplace/services/finance/util';
import { RepaymentChart } from './repayment-chart';

describe(RepaymentChart, () => {
  it('counts in years when it takes long', async () => {
    mountChart(48);

    const chart = await screen.findByRole('img', { name: /What you pay/ });

    expect(chart.textContent).toContain('Year 4');
  });

  it('counts in months when it does not', async () => {
    mountChart(12);

    const chart = await screen.findByRole('img', { name: /What you pay/ });

    expect(chart.textContent).toContain('12');
    expect(chart.textContent).not.toContain('Year');
  });

  it('shows how much is left instead', async () => {
    mountChart(48);

    await userEvent.click(
      await screen.findByRole('radio', { name: 'What is left' }),
    );

    expect(
      await screen.findByRole('img', { name: /What is left/ }),
    ).toBeInstanceOf(Element);
  });

  function mountChart(months: number) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en', currency: 'EUR' }),
      ],
    });
    const payments = repay({ amount: 12_000, months, interest: 6 });
    TestBed.createComponent(RepaymentChart, {
      bindings: [inputBinding('payments', () => payments)],
    });
  }
});
