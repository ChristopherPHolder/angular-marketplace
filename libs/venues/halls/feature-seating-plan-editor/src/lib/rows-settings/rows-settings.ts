import { Component, computed, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import { ROW_GAP, RowsPart, SEAT_GAP } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { NumberField } from '@marketplace/venues/halls/ui';
import {
  MOST_ROWS,
  MOST_SEATS,
  RowShape,
  SeatNumbering,
  rowsFor,
  shapeOf,
} from '@marketplace/venues/halls/util';
import { SingleRows } from '../single-rows/single-rows';

const NUMBERINGS: readonly {
  readonly value: SeatNumbering;
  readonly label: string;
}[] = [
  { value: 'from-left', label: '1, 2, 3 from the left' },
  { value: 'from-right', label: '1, 2, 3 from the right' },
  { value: 'odd', label: 'Odd: 1, 3, 5' },
  { value: 'even', label: 'Even: 2, 4, 6' },
];

/** A whole block of rows at once: how many, how long, how they bend and count. */
@Component({
  selector: 'venues-rows-settings',
  imports: [
    FormField,
    Input,
    NumberField,
    Select,
    SingleRows,
    Switch,
    TextPipe,
  ],
  templateUrl: './rows-settings.html',
  styleUrl: '../settings.scss',
})
export class RowsSettings {
  readonly part = input.required<RowsPart>();

  protected readonly draft = inject(PlanDraft);
  protected readonly shape = computed(() => shapeOf(this.part()));
  protected readonly aisles = computed(() => this.shape().aisles.join(', '));
  protected readonly numberings = NUMBERINGS;
  protected readonly mostRows = MOST_ROWS;
  protected readonly mostSeats = MOST_SEATS;
  protected readonly seatGap = SEAT_GAP;
  protected readonly rowGap = ROW_GAP;

  protected reshape(changes: Partial<RowShape>): void {
    const { id, rows, seatGap } = this.part();
    this.draft.change<RowsPart>(
      id,
      { rows: rowsFor({ ...this.shape(), ...changes }, rows, seatGap) },
      Date.now(),
    );
  }

  protected change(changes: Partial<RowsPart>): void {
    this.draft.change<RowsPart>(this.part().id, changes, Date.now());
  }

  protected count(asked: string): void {
    const numbering = NUMBERINGS.find(({ value }) => value === asked)?.value;
    if (numbering) this.reshape({ numbering });
  }

  /** "6, 18" means: an aisle after seat 6, and one after seat 18. */
  protected readAisles(typed: string): void {
    const aisles = [...new Set(typed.split(/\D+/).map(Number))]
      .filter((after) => after > 0)
      .sort((a, b) => a - b);
    this.reshape({ aisles });
  }
}
