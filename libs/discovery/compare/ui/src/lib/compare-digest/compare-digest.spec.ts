import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { CompareDigest } from '../compare-digest/compare-digest';

describe(CompareDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = listingMother.list(2);
    mountCompareDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(listingTitle));
  });

  function mountCompareDigest(total: number, newest: readonly Listing[]) {
    TestBed.createComponent(CompareDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
