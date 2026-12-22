import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  Promotion,
  promotionTitle,
} from '@marketplace/entities/promotion/model';
import { promotionMother } from '@marketplace/entities/promotion/testing';
import { VouchersDigest } from '../vouchers-digest/vouchers-digest';

describe(VouchersDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = promotionMother.list(2);
    mountVouchersDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(promotionTitle));
  });

  function mountVouchersDigest(total: number, newest: readonly Promotion[]) {
    TestBed.createComponent(VouchersDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
