import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Order, orderTitle } from '@marketplace/entities/order/model';
import { orderMother } from '@marketplace/entities/order/testing';
import { ContractsDigest } from '../contracts-digest/contracts-digest';

describe(ContractsDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = orderMother.list(2);
    mountContractsDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(orderTitle));
  });

  function mountContractsDigest(total: number, newest: readonly Order[]) {
    TestBed.createComponent(ContractsDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
