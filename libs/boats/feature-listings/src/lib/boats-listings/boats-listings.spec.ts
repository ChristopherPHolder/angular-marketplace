import { TestBed } from '@angular/core/testing';
import { BagStore } from '@marketplace/payments/data-access';
import { BoatsListings } from './boats-listings';

describe('BoatsListings', () => {
  it('adds a listing to the shared bag', async () => {
    const fixture = TestBed.createComponent(BoatsListings);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button').click();
    const names = TestBed.inject(BagStore)
      .items()
      .map(({ name }) => name);
    expect(names).toEqual(['Blue Heron']);
  });
});
