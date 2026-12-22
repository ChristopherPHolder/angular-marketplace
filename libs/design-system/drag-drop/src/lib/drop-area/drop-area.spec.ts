import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DragHandle } from '../drag-handle/drag-handle';
import { DropPlace } from '../drop-place/drop-place';
import { DropArea, Dropped } from './drop-area';

/** Shelves with things on them. A thing is never put where it is already. */
@Component({
  imports: [DragHandle, DropArea, DropPlace],
  template: `<ds-drop-area
    help="Press Space"
    [accepts]="fits"
    [announce]="say"
    (dropped)="move($event)"
  >
    @for (shelf of ['Top', 'Bottom']; track shelf) {
      <ds-drop-place [place]="shelf" [name]="shelf" [attr.data-shelf]="shelf" />
      @for (thing of on(shelf); track thing) {
        <button [dsDragHandle]="thing" [dsDragHandleName]="thing">
          {{ thing }} on {{ shelf }}
        </button>
      }
    }
  </ds-drop-area>`,
})
class Shelves {
  readonly where = signal<Readonly<Record<string, string>>>({
    Vase: 'Top',
    Book: 'Bottom',
  });

  readonly fits = (thing: string, shelf: string) =>
    this.where()[thing] !== shelf;
  readonly say = (thing: string, shelf = 'nowhere yet') =>
    `${thing} to ${shelf}`;

  on(shelf: string): readonly string[] {
    return Object.keys(this.where()).filter(
      (thing) => this.where()[thing] === shelf,
    );
  }

  move({ item, place }: Dropped<string, string>): void {
    this.where.update((where) => ({ ...where, [item]: place }));
  }
}

describe(DropArea, () => {
  it('takes something along with the keyboard, and keeps the focus on it', async () => {
    mountShelves();

    screen.getByRole('button', { name: 'Vase on Top' }).focus();
    await userEvent.keyboard(' ');
    expect(await screen.findByText('Vase to nowhere yet')).toBeTruthy();
    await userEvent.keyboard('{ArrowDown}');
    expect(await screen.findByText('Vase to Bottom')).toBeTruthy();
    await userEvent.keyboard(' ');

    const moved = await screen.findByRole('button', { name: 'Vase on Bottom' });
    await expect.poll(() => document.activeElement).toBe(moved);
  });

  it('leaves it where it was with Escape', async () => {
    mountShelves();

    screen.getByRole('button', { name: 'Book on Bottom' }).focus();
    await userEvent.keyboard(' {ArrowUp}{Escape} {Escape}');

    expect(screen.getByRole('button', { name: 'Book on Bottom' })).toBeTruthy();
  });

  it('puts it down at the closest place that takes it', async () => {
    mountShelves();
    putAt('Top', 0);
    putAt('Bottom', 200);
    const vase = await screen.findByRole('button', { name: 'Vase on Top' });

    fireEvent.pointerDown(vase, { button: 0, clientX: 0, clientY: 10 });
    fireEvent.pointerMove(vase, { clientX: 0, clientY: 40 });
    fireEvent.pointerUp(vase, { clientX: 0, clientY: 40 });

    // The shelf it stands on is closer, but doesn't count.
    await screen.findByRole('button', { name: 'Vase on Bottom' });
  });

  it('takes nothing along when somebody only presses', async () => {
    mountShelves();
    const vase = await screen.findByRole('button', { name: 'Vase on Top' });

    fireEvent.pointerDown(vase, { button: 0, clientX: 0, clientY: 10 });
    fireEvent.pointerMove(vase, { clientX: 1, clientY: 11 });
    fireEvent.pointerUp(vase, { clientX: 1, clientY: 11 });

    expect(screen.getByRole('button', { name: 'Vase on Top' })).toBeTruthy();
  });

  function mountShelves() {
    TestBed.createComponent(Shelves);
    TestBed.tick();
  }

  function putAt(shelf: string, top: number) {
    const place = document.querySelector<HTMLElement>(`[data-shelf=${shelf}]`);
    if (place) {
      place.getBoundingClientRect = () => new DOMRect(0, top, 100, 10);
    }
  }
});
