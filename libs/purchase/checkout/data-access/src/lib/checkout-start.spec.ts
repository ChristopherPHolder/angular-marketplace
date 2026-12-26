import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { checkoutStart } from './checkout-start';

describe('checkoutStart', () => {
  it.each([
    [{ listingId: 'demo:4' }, '/wheels/purchase/checkout?listingId=demo:4'],
    [{ orderId: 'demo:8' }, '/wheels/purchase/checkout/pay-an-order/demo:8'],
  ])('opens the page about %o', async (params, expected) => {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });

    await TestBed.runInInjectionContext(() => checkoutStart(params));

    expect(TestBed.inject(Router).url).toBe(expected);
  });
});
