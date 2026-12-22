import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { Quote } from '@marketplace/entities/quote/model';
import { quoteMother } from '@marketplace/entities/quote/testing';
import { provideFinanceFakes } from '@marketplace/services/finance/testing';
import { fakeIntersectionObserver } from '@marketplace/toolkit/testing';
import { MyLoanPage } from './my-loan-page';

describe(MyLoanPage, () => {
  it('says what is paid and what comes next', async () => {
    await openLoan(LOAN);

    expect(await screen.findByText('3 of 12 payments')).toBeInstanceOf(
      HTMLElement,
    );
    expect(valueOf('What is left')).toBe('€900');
    expect(valueOf('The next payment')).toBe('€100');
    expect(valueOf('Done on')).toBe('Dec 5, 2026');
    expect(getStat('The next payment')?.textContent).toContain('Apr 5, 2026');
  });

  it('asks the bank to let somebody pay more', async () => {
    const api = await openLoan({ ...LOAN, interest: 6 });
    const ask = await screen.findByRole('button', {
      name: 'Ask the bank for this',
    });
    expect(ask).toHaveProperty('disabled', true);

    fireEvent.input(screen.getByRole('slider'), { target: { value: '50' } });
    await expect.poll(() => ask).toHaveProperty('disabled', false);
    await userEvent.click(ask);

    expect(await screen.findByText(/We asked the bank/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { about: 'demo:5', answers: { extra: 50 } } },
    ]);
  });

  it('leads to the offer while nobody said yes', async () => {
    await openLoan({ ...LOAN, status: 'offered' });

    const link = await screen.findByRole('link', { name: 'See the offer' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/services/overview/service-offer/demo:5',
    );
  });

  const getStat = (label: string) =>
    screen.getByText(label, { selector: 'ds-stat dt' }).closest('ds-stat');
  const valueOf = (label: string) =>
    getStat(label)?.querySelector('.value')?.textContent;

  async function openLoan(loan: Partial<Quote>) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    fakeIntersectionObserver();
    TestBed.configureTestingModule({
      providers: [
        provideFinanceFakes({ quotes: [quoteMother.build(loan)] }),
        provideApiClientFake(),
        provideRouter([
          { path: 'my-loan/:id', component: MyLoanPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/my-loan/demo:5');
    return TestBed.inject(ApiClientFake);
  }
});

const LOAN: Partial<Quote> = {
  id: 'demo:5',
  kind: 'loan',
  status: 'accepted',
  title: 'Loan over 12 months',
  monthly: { amount: 100, currency: 'EUR' },
  interest: 0,
  months: 12,
  createdAt: '2025-12-05T10:00:00Z',
};
