import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideFinanceFakes } from '@marketplace/services/finance/testing';
import { fakeIntersectionObserver } from '@marketplace/toolkit/testing';
import { FinanceCalculatorPage } from './finance-calculator-page';

describe(FinanceCalculatorPage, () => {
  it('works it out again as soon as somebody pays more at once', async () => {
    const { monthly } = await openPage('/calculator?down=0&months=12');
    expect(monthly()).toBe('€1,283.42');

    fireEvent.input(
      await screen.findByRole('slider', { name: 'You pay at once' }),
      { target: { value: '3000' } },
    );

    await expect.poll(monthly).toBe('€1,026.74');
  });

  it('keeps everything in the address, to send it to somebody', async () => {
    const { router } = await openPage('/calculator?months=12');

    await userEvent.click(
      await screen.findByRole('radio', { name: /Fairlane Finance/ }),
    );
    await userEvent.click(
      await screen.findByRole('radio', { name: /Less every month/ }),
    );

    await expect
      .poll(() => router.url)
      .toBe('/calculator?months=12&lender=Fairlane%20Finance&way=falling');
  });

  it('starts with the price of a listing', async () => {
    await openPage('/calculator?listing=demo:7');

    expect(await screen.findByText('Comet 3')).toBeInstanceOf(HTMLElement);
    await expect
      .poll(
        () =>
          screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Price' })
            .value,
      )
      .toBe('24000');
  });

  it('takes along what was chosen when somebody applies', async () => {
    await openPage('/calculator?price=15000&months=24&way=last-large');

    const link = await screen.findByRole('link', { name: 'Apply with this' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/services/finance/finance-application?price=15000&down=3000&months=24&lender=Quarrystone%20Bank&way=last-large&extra=0',
    );
  });

  async function openPage(address: string) {
    fakeIntersectionObserver();
    TestBed.configureTestingModule({
      providers: [
        provideFinanceFakes({
          listings: [
            listingMother.build({
              id: 'demo:7',
              title: 'Comet 3',
              price: { amount: 24_000, currency: 'EUR' },
            }),
          ],
        }),
        provideApiClientFake(),
        provideRouter([
          { path: 'calculator', component: FinanceCalculatorPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(address);
    await screen.findByText('You borrow');
    return {
      router: TestBed.inject(Router),
      monthly: () =>
        screen.getByText('A month').nextElementSibling?.textContent,
    };
  }
});
