import { TestBed } from '@angular/core/testing';
import { BagStore } from '@marketplace/payments/data-access';
import { HorsesListings } from './horses-listings';

describe('HorsesListings', () => {
  it('adds a listing to the shared bag', async () => {
    const fixture = TestBed.createComponent(HorsesListings);
    await fixture.whenStable();
    fixture.nativeElement.querySelector('button').click();
    const names = TestBed.inject(BagStore)
      .items()
      .map(({ name }) => name);
    expect(names).toEqual(['Comet']);
  });
});
