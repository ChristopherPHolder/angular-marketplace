import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { RangeSlider, type NumberRange } from './range-slider';

describe(RangeSlider, () => {
  it('moves one end and leaves the other', async () => {
    const { findEnd, price } = mountPriceRange();

    slide(await findEnd('Lowest price'), 300);

    expect(price()).toEqual({ from: 300, to: 800 });
  });

  it('stops one end at the other', async () => {
    const { findEnd, price } = mountPriceRange();
    const from = await findEnd('Lowest price');

    slide(from, 950);

    expect(price()).toEqual({ from: 800, to: 800 });
    expect(from.valueAsNumber).toBe(800);
  });

  it('says the price of each end', async () => {
    const { findEnd } = mountPriceRange();

    const to = await findEnd('Highest price');

    await expect.poll(() => to.getAttribute('aria-valuetext')).toBe('€800');
  });

  it('reports the range once an end is let go', async () => {
    const { committedSpy, findEnd } = mountPriceRange();
    const to = await findEnd('Highest price');

    slide(to, 700);
    expect(committedSpy).not.toHaveBeenCalled();
    fireEvent.change(to);

    expect(committedSpy).toHaveBeenCalledExactlyOnceWith({
      from: 200,
      to: 700,
    });
  });

  it('is touched when the focus leaves both ends', async () => {
    const { findEnd, touchSpy } = mountPriceRange();
    await findEnd('Highest price');

    await userEvent.tab();
    await userEvent.tab();
    expect(touchSpy).not.toHaveBeenCalled();
    await userEvent.tab();

    expect(touchSpy).toHaveBeenCalledOnce();
  });
});

/** What a browser does while somebody drags a thumb. */
function slide(end: HTMLInputElement, value: number) {
  fireEvent.input(end, { target: { value } });
}

function mountPriceRange() {
  const price = signal<NumberRange>({ from: 200, to: 800 });
  const committedSpy = vi.fn<(price: NumberRange) => void>();
  const touchSpy = vi.fn<() => void>();

  TestBed.createComponent(RangeSlider, {
    bindings: [
      twoWayBinding('value', price),
      inputBinding('highest', () => 1000),
      inputBinding('step', () => 50),
      inputBinding('label', () => 'Price'),
      inputBinding('fromLabel', () => 'Lowest price'),
      inputBinding('toLabel', () => 'Highest price'),
      inputBinding('format', () => (value: number) => `€${value}`),
      outputBinding('committed', committedSpy),
      outputBinding('touch', touchSpy),
    ],
  });

  return {
    committedSpy,
    price,
    touchSpy,
    findEnd: (name: string) =>
      screen.findByRole<HTMLInputElement>('slider', { name }),
  };
}
