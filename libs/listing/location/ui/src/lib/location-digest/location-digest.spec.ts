import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Address, addressTitle } from '@marketplace/entities/address/model';
import { addressMother } from '@marketplace/entities/address/testing';
import { LocationDigest } from '../location-digest/location-digest';

describe(LocationDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = addressMother.list(2);
    mountLocationDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(addressTitle));
  });

  function mountLocationDigest(total: number, newest: readonly Address[]) {
    TestBed.createComponent(LocationDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
