import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { FadingEdges } from './fading-edges';

describe(FadingEdges, () => {
  it('fades only the edge behind which there is more', async () => {
    const { maskAt } = await mountRow(1000);

    await expect
      .poll(() => maskAt(0))
      .toMatch(/black 0px, black calc\(100% - calc/);
    await expect
      .poll(() => maskAt(300))
      .toMatch(/black calc.*black calc\(100% - calc/);
    await expect.poll(() => maskAt(700)).toMatch(/black calc.*100% - 0px/);
  });

  it('leaves alone what fits', async () => {
    const { maskAt } = await mountRow(300);

    await expect.poll(() => maskAt(0)).toBe('');
  });

  it('starts at the right where people read from there', async () => {
    const { maskAt, row } = await mountRow(1000);
    row.style.direction = 'rtl';

    await expect.poll(() => maskAt(-700)).toMatch(/to left.*100% - 0px/);
  });
});

/** jsdom has no layout, so the test says how long the row is. */
async function mountRow(length: number) {
  TestBed.createComponent(Row);
  const row = await screen.findByRole('list');
  Object.defineProperties(row, {
    clientWidth: { get: () => 300 },
    scrollWidth: { get: () => length },
  });
  return {
    row,
    maskAt: (position: number) => {
      row.scrollLeft = position;
      fireEvent.scroll(row);
      return row.style.maskImage;
    },
  };
}

@Component({
  imports: [FadingEdges],
  template: `<ul dsFadingEdges>
    <li>Everything that is on the way</li>
  </ul>`,
})
class Row {}
