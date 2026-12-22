import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  OrderDeliveryMode,
  OrderStatus,
} from '@marketplace/entities/order/model';
import { HistoryProgress } from './history-progress';

describe(HistoryProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountProgress('paid', 'parcel');

    expect(await screen.findByText('On its way')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('listitem', { current: 'step' }).textContent,
    ).toContain('Paid');
  });

  it('has no road for what somebody picks up', async () => {
    mountProgress('ready', 'pickup');

    expect(
      (await screen.findByRole('listitem', { current: 'step' })).textContent,
    ).toContain('Ready for pickup');
    expect(screen.queryByText('On its way')).toBeNull();
  });

  it('is short for a download', async () => {
    mountProgress('paid', 'digital');

    expect(await screen.findAllByRole('listitem')).toHaveLength(3);
  });

  it('says only what happened when it was called off', async () => {
    mountProgress('cancelled', 'parcel');

    expect(await screen.findByText('Cancelled')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Paid')).toBeNull();
  });

  function mountProgress(status: OrderStatus, deliveryMode: OrderDeliveryMode) {
    TestBed.createComponent(HistoryProgress, {
      bindings: [inputBinding('order', () => ({ status, deliveryMode }))],
    });
  }
});
