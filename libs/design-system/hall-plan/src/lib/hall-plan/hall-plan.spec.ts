import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlaceState } from '../places/places';
import { HallPlanView, PlaceGrain } from './hall-plan';

/** Two rows of five seats, a seat every meter, so tests can say where they press. */
const HALL: HallPlan = {
  width: 20,
  depth: 10,
  parts: [
    {
      kind: 'rows',
      id: 'A',
      name: 'Stalls',
      at: { x: 10, y: 4 },
      seatGap: 1,
      rowGap: 1,
      rows: [
        { name: '1', seats: 5, marks: [{ seat: 5, mark: 'blocked' }] },
        { name: '2', seats: 5 },
      ],
    },
  ],
  landmarks: [],
};

describe(HallPlanView, () => {
  it('takes a place that is pressed, and puts it back', async () => {
    const { selected, press } = await mountHall();

    press(8, 4);
    expect(selected()).toEqual(['A/1/1']);
    expect(
      await screen.findByRole('option', { name: 'Seat A/1/1', selected: true }),
    ).toBeTruthy();

    press(8, 4);
    expect(selected()).toEqual([]);
  });

  it('says why a place can’t be had', async () => {
    const { selected, refused, press } = await mountHall();

    press(9, 4);
    press(12, 4);

    expect(refused.mock.calls).toEqual([['taken'], ['taken']]);
    expect(selected()).toEqual([]);
  });

  it('stops at the most somebody may have', async () => {
    const { selected, refused, press } = await mountHall({ most: 2 });

    press(8, 5);
    press(9, 5);
    press(10, 5);

    expect(selected()).toEqual(['A/2/1', 'A/2/2']);
    expect(refused).toHaveBeenCalledExactlyOnceWith('full');
  });

  it('goes from place to place with the arrow keys', async () => {
    const { selected, list } = await mountHall();
    list.focus();
    expect(
      await screen.findByRole('option', { name: 'Seat A/1/1' }),
    ).toBeTruthy();

    await userEvent.keyboard('{ArrowDown}{ArrowRight}{Enter}{End} ');

    expect(selected()).toEqual(['A/2/2', 'A/2/5']);
    await expect
      .poll(() => list.getAttribute('aria-activedescendant'))
      .toBe(screen.getByRole('option', { name: 'Seat A/2/5' }).id);
  });

  it('takes what is left of a row at once', async () => {
    const { selected, press } = await mountHall({ grain: 'row' });

    press(10, 4);

    expect(selected()).toEqual(['A/1/1', 'A/1/3', 'A/1/4']);
  });

  it('takes everything in a frame', async () => {
    const { selected, list } = await mountHall({ framing: true });

    fireEvent.pointerDown(list, at(7.5, 4.5));
    fireEvent.pointerMove(list, at(10.4, 5.5));
    fireEvent.pointerUp(list, at(10.4, 5.5));

    expect(selected()).toEqual(['A/2/1', 'A/2/2', 'A/2/3']);
  });
});

async function mountHall({
  most = Infinity,
  grain = 'place' as PlaceGrain,
  framing = false,
} = {}) {
  // 448 by 248 pixels, so everything is in view at 20 pixels for a meter.
  const measure = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = () => new DOMRect(0, 0, 448, 248);
  onTestFinished(() => {
    Element.prototype.getBoundingClientRect = measure;
  });
  const selected = signal<readonly string[]>([]);
  const refused = vi.fn();
  TestBed.createComponent(HallPlanView, {
    bindings: [
      inputBinding('plan', () => HALL),
      inputBinding('label', () => 'Hall'),
      inputBinding('labels', () => ({
        zoomIn: 'Closer',
        zoomOut: 'Farther',
        fit: 'Show all',
      })),
      inputBinding(
        'states',
        () => new Map<string, PlaceState>([['A/1/2', 'taken']]),
      ),
      inputBinding('textOf', () => (id: string) => `Seat ${id}`),
      inputBinding('most', () => most),
      inputBinding('grain', () => grain),
      inputBinding('framing', () => framing),
      twoWayBinding('selected', selected),
      outputBinding('refused', refused),
    ],
  });
  const list = await screen.findByRole('listbox', { name: 'Hall' });
  await expect
    .poll(() => list.parentElement?.style.transform)
    .toContain('scale(20)');
  return {
    list,
    selected,
    refused,
    press: (x: number, y: number) => {
      fireEvent.pointerDown(list, at(x, y));
      fireEvent.pointerUp(list, at(x, y));
    },
  };
}

/** From meters to pixels: the hall begins 24 pixels from the edges. */
const at = (x: number, y: number) => ({
  pointerId: 1,
  button: 0,
  clientX: 24 + x * 20,
  clientY: 24 + y * 20,
});
