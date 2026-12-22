import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AddressValues, injectAddressValues } from './address-values';

describe(AddressValues, () => {
  it('starts with what is usual', async () => {
    const { loan } = await open('/loan');

    expect(loan.values()).toEqual({ price: 15000, months: 48, way: 'equal' });
  });

  it('reads the address, each value as what it is', async () => {
    const { loan } = await open('/loan?price=900&way=falling');

    expect(loan.values()).toEqual({ price: 900, months: 48, way: 'falling' });
  });

  it.each(['many', '', 'Infinity'])(
    'does not believe that “%s” is a number',
    async (written) => {
      const { loan } = await open(`/loan?price=${written}`);

      expect(loan.values().price).toBe(15000);
    },
  );

  it('brings values back to what is possible', async () => {
    const { loan } = await open('/loan?price=9000000');

    expect(loan.values().price).toBe(100000);
  });

  it('answers at once, and the address follows', async () => {
    const { loan, router } = await open('/loan?from=home');

    loan.change({ price: 20000 });
    loan.change({ price: 21000 });

    expect(loan.values().price).toBe(21000);
    await expect.poll(() => router.url).toBe('/loan?from=home&price=21000');
    expect(loan.values().price).toBe(21000);
  });

  it('leaves out what is as it was at the start', async () => {
    const { loan, router } = await open('/loan?price=20000');

    loan.change({ price: 15000 });

    await expect.poll(() => router.url).toBe('/loan');
  });

  async function open(address: string) {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'loan', component: LoanPage }])],
    });
    const harness = await RouterTestingHarness.create();
    const { loan } = await harness.navigateByUrl(address, LoanPage);
    return { loan, router: TestBed.inject(Router) };
  }
});

@Component({ template: '' })
class LoanPage {
  readonly loan = injectAddressValues(
    () => ({ price: 15000, months: 48, way: 'equal' }),
    (values) => ({ ...values, price: Math.min(values.price, 100000) }),
  );
}
