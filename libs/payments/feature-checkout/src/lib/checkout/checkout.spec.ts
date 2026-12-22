import { TestBed } from '@angular/core/testing';
import { BagStore } from '@marketplace/payments/data-access';
import { Checkout } from './checkout';

describe('Checkout', () => {
  it('shows the bag total', async () => {
    TestBed.inject(BagStore).add({ id: '1', name: 'Skiff', price: 1200 });
    const fixture = TestBed.createComponent(Checkout);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('strong').textContent).toBe(
      '€1,200',
    );
  });
});
