import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { StatusWay } from './status-way';

describe(StatusWay, () => {
  it('shows the whole way with where it is now', async () => {
    mountWay('sent');

    expect(await screen.findByText('Sent')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(
      screen.getByRole('listitem', { current: 'step' }).textContent,
    ).toContain('Sent');
  });

  it('only says what happened when it left the way', async () => {
    mountWay('cancelled');

    expect(await screen.findByText('Cancelled')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Delivered')).toBeNull();
  });

  function mountWay(status: string) {
    TestBed.createComponent(StatusWay, {
      bindings: [
        inputBinding('status', () => status),
        inputBinding('way', () => ['placed', 'sent', 'delivered']),
        inputBinding('statuses', () => [
          { value: 'placed', label: 'Placed' },
          { value: 'sent', label: 'Sent' },
          { value: 'delivered', label: 'Delivered' },
          { value: 'cancelled', label: 'Cancelled', tone: 'danger' },
        ]),
      ],
    });
  }
});
