import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Kanban } from './kanban';
import { KanbanColumn } from './move-card';

describe(Kanban, () => {
  it('groups the cards by column', async () => {
    const { getCards } = await mountOrders();

    expect(getCards('New')).toEqual(['Kayak', 'Tent']);
    expect(getCards('Packed')).toEqual(['Lamp']);
    expect(
      within(screen.getByRole('region', { name: /Sent/ })).getByText(
        'No orders',
      ),
    ).toBeTruthy();
  });

  it('moves a card to the next column with the keyboard', async () => {
    const { orders, getCards, getHandle } = await mountOrders();
    getHandle('Kayak').focus();

    await userEvent.keyboard(' {ArrowRight}');
    await expect.poll(() => getCards('Packed')).toEqual(['Kayak', 'Lamp']);
    await expect.poll(() => document.activeElement).toBe(getHandle('Kayak'));
    await userEvent.keyboard('{ArrowDown} ');

    await expect.poll(() => getCards('Packed')).toEqual(['Lamp', 'Kayak']);
    expect(orders.moved).toEqual([
      {
        card: 'Kayak',
        from: { column: 'new', index: 0 },
        to: { column: 'packed', index: 1 },
      },
    ]);
  });

  it('reads out where the card is', async () => {
    const { getHandle } = await mountOrders();
    getHandle('Tent').focus();

    await userEvent.keyboard(' {ArrowRight}');

    expect(await screen.findByText('Tent, Packed, 2 of 2')).toBeTruthy();
  });

  it('puts the card back with Escape', async () => {
    const { orders, getCards, getHandle } = await mountOrders();
    getHandle('Kayak').focus();
    await userEvent.keyboard(' {ArrowRight}');
    await expect.poll(() => getCards('New')).toEqual(['Tent']);

    await userEvent.keyboard('{Escape}');

    await expect.poll(() => getCards('New')).toEqual(['Kayak', 'Tent']);
    expect(orders.moved).toEqual([]);
  });
});

async function mountOrders() {
  const { componentInstance: orders } = TestBed.createComponent(Orders);
  await screen.findByRole('group', { name: 'Orders' });
  return {
    orders,
    getHandle: (name: string) =>
      screen.getByRole('button', { name: `Move ${name}` }),
    getCards: (column: string) =>
      within(screen.getByRole('region', { name: new RegExp(column) }))
        .queryAllByRole('listitem')
        .map((card) => card.textContent.trim()),
  };
}

@Component({
  imports: [Kanban],
  template: `
    <ds-kanban
      label="Orders"
      emptyText="No orders"
      [handleLabel]="handleLabel"
      [placeText]="placeText"
      [(columns)]="columns"
      (moved)="moved.push($event)"
    >
      <ng-template let-order>{{ order }}</ng-template>
    </ds-kanban>
  `,
})
class Orders {
  readonly columns = signal<readonly KanbanColumn<string>[]>([
    { id: 'new', label: 'New', cards: ['Kayak', 'Tent'] },
    { id: 'packed', label: 'Packed', cards: ['Lamp'] },
    { id: 'sent', label: 'Sent', cards: [] },
  ]);
  readonly moved: unknown[] = [];
  readonly handleLabel = (order: string) => `Move ${order}`;
  readonly placeText = (
    order: string,
    column: string,
    place: number,
    total: number,
  ) => `${order}, ${column}, ${place} of ${total}`;
}
