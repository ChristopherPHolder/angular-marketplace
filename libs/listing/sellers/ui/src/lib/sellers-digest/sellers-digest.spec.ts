import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Seller, sellerTitle } from '@marketplace/entities/seller/model';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { SellersDigest } from '../sellers-digest/sellers-digest';

describe(SellersDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = sellerMother.list(2);
    mountSellersDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(sellerTitle));
  });

  function mountSellersDigest(total: number, newest: readonly Seller[]) {
    TestBed.createComponent(SellersDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
