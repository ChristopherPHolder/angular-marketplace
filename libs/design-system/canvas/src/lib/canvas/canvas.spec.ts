import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CanvasChoice, CanvasItem } from '../canvas-item/canvas-item';
import { CanvasLink } from '../canvas-links/canvas-link';
import { CanvasLinks } from '../canvas-links/canvas-links';
import { Canvas } from './canvas';
import { Point } from './view';

describe(Canvas, () => {
  it('starts with everything in view, and goes back to that', async () => {
    const { page } = await mountHall();
    expect(page.zoom()).toBeUndefined();

    await userEvent.click(screen.getByRole('button', { name: 'Closer' }));
    expect(page.zoom()).toBeCloseTo(12.5);

    await userEvent.click(screen.getByRole('button', { name: 'Show all' }));
    expect(page.zoom()).toBeUndefined();
  });

  it('zooms and moves with the keyboard', async () => {
    const { page, hall } = await mountHall();
    hall.focus();

    await userEvent.keyboard('+{ArrowRight}');

    expect(page.zoom()).toBeCloseTo(12.5);
    pressAt(hall, 224, 124);
    // The middle of the frame is 40 pixels further to the right now.
    expect(page.pressed()?.x).toBeCloseTo(20 + 40 / 12.5);
  });

  it('says where somebody pressed, in units of the content', async () => {
    const { page, hall } = await mountHall();

    pressAt(hall, 124, 94);

    expect(page.pressed()).toEqual({ x: 10, y: 2 });
  });

  it('is pushed by a drag, which isn’t a press', async () => {
    const { page, hall } = await mountHall();

    fireEvent.pointerDown(hall, { pointerId: 1, clientX: 100, clientY: 100 });
    fireEvent.pointerMove(hall, { pointerId: 1, clientX: 150, clientY: 100 });
    fireEvent.pointerUp(hall, { pointerId: 1, clientX: 150, clientY: 100 });
    expect(page.pressed()).toBeUndefined();

    pressAt(hall, 174, 94);
    expect(page.pressed()).toEqual({ x: 10, y: 2 });
  });

  it('zooms with two fingers', async () => {
    const { page, hall } = await mountHall();

    fireEvent.pointerDown(hall, { pointerId: 1, clientX: 100, clientY: 100 });
    fireEvent.pointerDown(hall, { pointerId: 2, clientX: 200, clientY: 100 });
    fireEvent.pointerMove(hall, { pointerId: 2, clientX: 300, clientY: 100 });

    expect(page.zoom()).toBeCloseTo(20);
  });
});

describe(CanvasItem, () => {
  it('follows the pointer in steps, and says so once', async () => {
    const { page, table } = await mountHall();

    fireEvent.pointerDown(table, { pointerId: 1, clientX: 80, clientY: 100 });
    fireEvent.pointerMove(table, { pointerId: 1, clientX: 96, clientY: 100 });
    fireEvent.pointerMove(table, { pointerId: 1, clientX: 112, clientY: 100 });
    expect(page.moves()).toEqual([]);
    fireEvent.pointerUp(table, { pointerId: 1 });

    // 32 pixels are 3.2 meters, and it stops at every half one.
    expect(page.moves()).toEqual([{ x: 7, y: 2 }]);
    expect(page.pressed()).toBeUndefined();
  });

  it('says whether something is chosen together with others', async () => {
    const { page, table } = await mountHall();

    fireEvent.pointerDown(table, { pointerId: 1, shiftKey: true });
    fireEvent.pointerUp(table, { pointerId: 1 });
    table.focus();
    await userEvent.keyboard('{Enter}');

    expect(page.choices()).toEqual([true, false]);
  });

  it('moves with the arrow keys and stays on the canvas', async () => {
    const { page, table } = await mountHall();
    table.focus();

    await userEvent.keyboard('{ArrowRight}{Shift>}{ArrowUp}{/Shift}');

    expect(page.moves()).toEqual([
      { x: 4.5, y: 2 },
      { x: 4.5, y: 0 },
    ]);
  });
});

describe(CanvasLink, () => {
  it('goes from one point to the other', async () => {
    await mountHall();

    expect(
      document.querySelector('path[dsCanvasLink]')?.getAttribute('d'),
    ).toBe('M 4 2 L 30 5');
  });
});

@Component({
  imports: [Canvas, CanvasItem, CanvasLink, CanvasLinks],
  template: `<ds-canvas
    label="Hall"
    [width]="40"
    [height]="10"
    [labels]="{ zoomIn: 'Closer', zoomOut: 'Farther', fit: 'Show all' }"
    [(zoom)]="zoom"
    (pressed)="pressed.set($event)"
  >
    <ds-canvas-links>
      <svg:path
        dsCanvasLink
        shape="straight"
        [from]="{ x: x(), y: y() }"
        [to]="{ x: 30, y: 5 }"
      />
    </ds-canvas-links>
    <div
      dsCanvasItem="Table 4"
      [step]="0.5"
      [(x)]="x"
      [(y)]="y"
      (moved)="add($event)"
      (chosen)="choose($event)"
    ></div>
  </ds-canvas>`,
})
class Hall {
  readonly zoom = signal<number | undefined>(undefined);
  readonly x = signal(4);
  readonly y = signal(2);
  readonly pressed = signal<Point | undefined>(undefined);
  readonly moves = signal<readonly Point[]>([]);

  readonly choices = signal<readonly boolean[]>([]);

  protected choose({ isTogether }: CanvasChoice): void {
    this.choices.update((choices) => [...choices, isTogether]);
  }

  protected add(move: Point): void {
    this.moves.update((moves) => [...moves, move]);
  }
}

/** 448 by 248 pixels, so everything is in view at 10 pixels for a meter. */
async function mountHall() {
  const measure = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = () => new DOMRect(0, 0, 448, 248);
  onTestFinished(() => {
    Element.prototype.getBoundingClientRect = measure;
  });
  const { componentInstance: page } = TestBed.createComponent(Hall);
  const hall = await screen.findByRole('group', { name: 'Hall' });
  await expect
    .poll(() => hall.querySelector<HTMLElement>('.content')?.style.transform)
    .toContain('scale(10)');
  return {
    page,
    hall,
    table: screen.getByRole('button', { name: 'Table 4' }),
  };
}

function pressAt(element: HTMLElement, clientX: number, clientY: number) {
  fireEvent.pointerDown(element, { pointerId: 1, clientX, clientY });
  fireEvent.pointerUp(element, { pointerId: 1, clientX, clientY });
}
