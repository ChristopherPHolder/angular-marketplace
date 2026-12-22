import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DragList } from './drag-list';

describe(DragList, () => {
  it('moves an item with the keyboard and keeps the focus on it', async () => {
    const { photos, getHandle, getOrder } = await mountPhotos();
    getHandle('Front').focus();

    await userEvent.keyboard(' {ArrowDown}');
    await expect.poll(getOrder).toEqual(['Side', 'Front', 'Back']);
    await expect.poll(() => document.activeElement).toBe(getHandle('Front'));
    expect(photos.moved).toEqual([]);
    await userEvent.keyboard('{ArrowDown} ');

    expect(photos.moved).toEqual([{ item: 'Front', from: 0, to: 2 }]);
  });

  it('reads out the new place', async () => {
    const { getHandle } = await mountPhotos();
    getHandle('Front').focus();

    await userEvent.keyboard(' {ArrowDown}');

    expect(await screen.findByText('Front, 2 of 3')).toBeTruthy();
  });

  it('puts the item back with Escape', async () => {
    const { photos, getHandle, getOrder } = await mountPhotos();
    getHandle('Front').focus();
    await userEvent.keyboard(' {ArrowDown}{ArrowDown}');
    await expect.poll(getOrder).toEqual(['Side', 'Back', 'Front']);

    await userEvent.keyboard('{Escape}');

    await expect.poll(getOrder).toEqual(['Front', 'Side', 'Back']);
    expect(photos.moved).toEqual([]);
  });

  it("doesn't move anything before it is lifted", async () => {
    const { getHandle, getOrder } = await mountPhotos();
    getHandle('Front').focus();

    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard(' {ArrowDown}');

    await expect.poll(getOrder).toEqual(['Side', 'Front', 'Back']);
  });

  it('moves an item with a finger', async () => {
    const { photos, getHandle, getOrder } = await mountPhotos();
    giveRowsAHeightOf(50);

    fireEvent.pointerDown(getHandle('Back'), { button: 0, clientY: 125 });
    fireEvent.pointerMove(getHandle('Back'), { clientY: 10 });
    await expect.poll(getOrder).toEqual(['Back', 'Front', 'Side']);
    fireEvent.pointerUp(getHandle('Back'));

    expect(photos.moved).toEqual([{ item: 'Back', from: 2, to: 0 }]);
  });
});

/** jsdom has no layout. */
function giveRowsAHeightOf(height: number) {
  screen.getAllByRole('listitem').forEach((row, index) => {
    row.getBoundingClientRect = () =>
      new DOMRect(0, index * height, 300, height);
  });
}

async function mountPhotos() {
  const { componentInstance: photos } = TestBed.createComponent(Photos);
  await screen.findByRole('list', { name: 'Photos' });
  return {
    photos,
    getHandle: (name: string) =>
      screen.getByRole('button', { name: `Move ${name}` }),
    getOrder: () =>
      screen.getAllByRole('listitem').map((row) => row.textContent.trim()),
  };
}

@Component({
  imports: [DragList],
  template: `
    <ds-drag-list
      label="Photos"
      [handleLabel]="handleLabel"
      [placeText]="placeText"
      [(items)]="items"
      (moved)="moved.push($event)"
    >
      <ng-template let-photo>{{ photo }}</ng-template>
    </ds-drag-list>
  `,
})
class Photos {
  readonly items = signal<readonly string[]>(['Front', 'Side', 'Back']);
  readonly moved: unknown[] = [];
  readonly handleLabel = (photo: string) => `Move ${photo}`;
  readonly placeText = (photo: string, place: number, total: number) =>
    `${photo}, ${place} of ${total}`;
}
