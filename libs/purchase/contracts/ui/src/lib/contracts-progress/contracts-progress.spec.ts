import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { OrderStatus } from '@marketplace/entities/order/model';
import { ContractsProgress } from '../contracts-progress/contracts-progress';

describe(ContractsProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountContractsProgress('paid');

    expect(await screen.findByText('Ordered')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Paid')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Being prepared')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
  });

  it('says only what happened when it left the usual way', async () => {
    mountContractsProgress('ready');

    expect(await screen.findByText('Ready for pickup')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('Paid')).toBeNull();
  });

  function mountContractsProgress(status: OrderStatus) {
    TestBed.createComponent(ContractsProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
