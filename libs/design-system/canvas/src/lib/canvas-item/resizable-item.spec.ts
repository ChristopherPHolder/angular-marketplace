import { Component, computed, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Rectangle } from '@marketplace/toolkit/geometry';
import { Canvas } from '../canvas/canvas';
import { CanvasItem } from './canvas-item';

describe('a canvas item with a size', () => {
  it('grows at the corner somebody pulls, once it is chosen', async () => {
    const { wall, picture } = await mountWall();
    expect(screen.queryByRole('button', { name: 'Resize' })).toBeNull();

    fireEvent.pointerDown(picture, { pointerId: 1, clientX: 60, clientY: 60 });
    fireEvent.pointerUp(picture, { pointerId: 1 });
    const corner = await screen.findByRole('button', { name: 'Resize' });
    fireEvent.pointerDown(corner, { pointerId: 1, clientX: 100, clientY: 80 });
    fireEvent.pointerMove(corner, { pointerId: 1, clientX: 140, clientY: 80 });
    fireEvent.pointerUp(corner, { pointerId: 1 });

    // Twice as wide as high, whatever happens.
    expect(wall.box()).toEqual({ x: 2, y: 2, width: 12, height: 6 });
    expect(wall.resized()).toEqual([wall.box()]);
  });

  it('can be resized with the arrow keys', async () => {
    const { wall } = await mountWall();
    wall.isChosen.set(true);
    const corner = await screen.findByRole('button', { name: 'Resize' });
    corner.focus();

    await userEvent.keyboard('{Shift>}{ArrowRight}{/Shift}');

    expect(wall.box()).toMatchObject({ width: 12, height: 6 });
  });

  it('goes back when the finger is taken away by the system', async () => {
    const { wall } = await mountWall();
    wall.isChosen.set(true);
    const corner = await screen.findByRole('button', { name: 'Resize' });

    fireEvent.pointerDown(corner, { pointerId: 1, clientX: 100, clientY: 80 });
    fireEvent.pointerMove(corner, { pointerId: 1, clientX: 140, clientY: 80 });
    fireEvent.pointerCancel(corner, { pointerId: 1 });

    expect(wall.box()).toEqual({ x: 2, y: 2, width: 8, height: 4 });
  });

  it('stops at a line, and shows it as long as it is held', async () => {
    const { wall, picture } = await mountWall();
    const lines = () => document.querySelectorAll('.line').length;

    fireEvent.pointerDown(picture, { pointerId: 1, clientX: 60, clientY: 60 });
    // Its middle comes 4 pixels before the middle of the wall.
    fireEvent.pointerMove(picture, { pointerId: 1, clientX: 196, clientY: 60 });
    await expect.poll(lines).toBe(1);
    expect(wall.box().x).toBe(16);

    fireEvent.pointerUp(picture, { pointerId: 1 });
    await expect.poll(lines).toBe(0);
  });

  it('stays on the canvas with all of it', async () => {
    const { wall, picture } = await mountWall();
    picture.focus();

    await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}');

    expect(wall.box().y).toBe(6);
  });
});

@Component({
  imports: [Canvas, CanvasItem],
  template: `<ds-canvas
    label="Wall"
    [width]="40"
    [height]="10"
    [guides]="[{ x: 20 }]"
    [labels]="labels"
  >
    <div
      dsCanvasItem="Picture"
      resizable
      [ratio]="2"
      [selected]="isChosen()"
      [(x)]="x"
      [(y)]="y"
      [(width)]="width"
      [(height)]="height"
      (chosen)="isChosen.set(true)"
      (resized)="add($event)"
    ></div>
  </ds-canvas>`,
})
class Wall {
  readonly isChosen = signal(false);
  readonly x = signal(2);
  readonly y = signal(2);
  readonly width = signal<number | undefined>(8);
  readonly height = signal<number | undefined>(4);
  readonly resized = signal<readonly Rectangle[]>([]);
  readonly box = computed(() => ({
    x: this.x(),
    y: this.y(),
    width: this.width(),
    height: this.height(),
  }));
  protected readonly labels = {
    zoomIn: 'Closer',
    zoomOut: 'Farther',
    fit: 'Show all',
    resize: 'Resize',
  };

  protected add(box: Rectangle): void {
    this.resized.update((all) => [...all, box]);
  }
}

/** 448 by 248 pixels: ten of them for each unit, and 24 around it at the left. */
async function mountWall() {
  const measure = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = () => new DOMRect(0, 0, 448, 248);
  onTestFinished(() => {
    Element.prototype.getBoundingClientRect = measure;
  });
  const { componentInstance: wall } = TestBed.createComponent(Wall);
  const group = await screen.findByRole('group', { name: 'Wall' });
  await expect
    .poll(() => group.querySelector<HTMLElement>('.content')?.style.transform)
    .toContain('scale(10)');
  return { wall, picture: screen.getByRole('button', { name: 'Picture' }) };
}
