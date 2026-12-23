import { Component, computed, input } from '@angular/core';
import {
  HallPart,
  boundsOfPart,
  tableSize,
} from '@marketplace/toolkit/hall-plan';
import { placesOfPart, rowEnds } from '../places/places';
import { HallPaint, paintPlaces } from './hall-paint';

/** In meters, when somebody looks from so far away that a letter has to grow. */
const LETTER_WIDTH = 0.35;

/** Rows, a table or an area to stand in, drawn in meters inside of an `<svg>`. */
@Component({
  // SVG has no elements of our own, so it sits on a group.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'g[dsHallPart]',
  templateUrl: './hall-part.html',
  styleUrl: './hall-part.scss',
})
export class HallPartDrawing {
  readonly part = input.required<HallPart>({ alias: 'dsHallPart' });
  readonly paint = input<HallPaint>({});
  /** Names of rows only when there is room to read them. */
  readonly names = input<'none' | 'part' | 'rows'>('rows');

  protected readonly places = computed(() => placesOfPart(this.part()));
  protected readonly looks = computed(() =>
    paintPlaces(this.places(), this.paint()),
  );
  protected readonly rows = computed(() =>
    this.names() === 'rows' ? rowEnds(this.places()) : [],
  );
  protected readonly table = computed(() => {
    const part = this.part();
    if (part.kind !== 'table') return undefined;
    const { length, radius } = tableSize(part);
    const { x, y } = part.at;
    return {
      isRound: part.shape === 'round',
      length,
      radius,
      turn: `translate(${x} ${y}) rotate(${part.angle ?? 0})`,
    };
  });
  /**
   * Rows have their name behind them, and so has a table that is too small for
   * its name. Everything else has it in the middle.
   */
  protected readonly title = computed(() => {
    const part = this.part();
    const { x, y, width, height } = boundsOfPart(part);
    const table = this.table();
    const isBelow = table
      ? part.name.length * LETTER_WIDTH > table.length
      : part.kind === 'rows';
    return {
      place: isBelow ? 'below' : table ? 'on-table' : 'inside',
      x: x + width / 2,
      y: isBelow ? y + height + 0.3 : y + height / 2,
    };
  });
}
