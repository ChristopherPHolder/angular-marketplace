import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { HistoryDigest } from '../history-digest/history-digest';

describe(HistoryDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = listingMother.list(2);
    mountHistoryDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(listingTitle));
  });

  function mountHistoryDigest(total: number, newest: readonly Listing[]) {
    TestBed.createComponent(HistoryDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
