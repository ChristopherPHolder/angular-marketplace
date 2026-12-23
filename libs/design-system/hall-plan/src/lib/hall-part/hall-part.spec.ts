import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HallPart } from '@marketplace/toolkit/hall-plan';
import { screen } from '@testing-library/dom';
import { HallPartDrawing } from './hall-part';

describe(HallPartDrawing, () => {
  it('writes a short name on the table', async () => {
    const nameAt = await mountTable('7');

    expect(nameAt).toBe(TABLE.at.y);
  });

  it('writes a long name under the table, so that no seat is covered', async () => {
    const nameAt = await mountTable('Box, left');

    expect(nameAt).toBeGreaterThan(TABLE.at.y + 1);
  });
});

const TABLE = {
  kind: 'table',
  shape: 'round',
  id: 'T1',
  at: { x: 4, y: 4 },
  seats: 4,
} as const;

@Component({
  imports: [HallPartDrawing],
  template: `<svg><g [dsHallPart]="part()" /></svg>`,
})
class Drawing {
  readonly part = input.required<HallPart>();
}

/** Where the name is, in meters from the front. */
async function mountTable(name: string): Promise<number> {
  const fixture = TestBed.createComponent(Drawing, {
    bindings: [inputBinding('part', () => ({ ...TABLE, name }))],
  });
  await fixture.whenStable();
  return Number(screen.getByText(name).getAttribute('y'));
}
