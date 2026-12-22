import {
  Component,
  afterNextRender,
  computed,
  input,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Table } from '@marketplace/design-system/table';
import { OpeningHours } from '@marketplace/toolkit/dates';
import { ClockPipe } from '../clock-pipe';
import { readOpeningHours, weekOf } from '../opening-hours';
import { WeekdayPipe } from '../weekday-pipe';

/** On the page of a listing: the whole week, with the current day standing out. */
@Component({
  selector: 'field-opening-hours-display',
  imports: [ClockPipe, Table, TextPipe, WeekdayPipe],
  templateUrl: './opening-hours-display.html',
  styles: `
    table {
      inline-size: auto;
      max-inline-size: 100%;
      font-variant-numeric: tabular-nums;
    }
    th[scope='row'] {
      font-weight: inherit;
      text-align: start;
    }
    tr[aria-current] {
      font-weight: 600;
    }
    .closed {
      color: var(--color-text-muted);
    }
    .visually-hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `,
})
export class OpeningHoursDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly OpeningHours[] | undefined, unknown>(
    undefined,
    { transform: readOpeningHours },
  );

  protected readonly week = computed(() => weekOf(this.value() ?? []));
  /** Only in the browser: the server doesn't know which day it is for the visitor. */
  protected readonly today = signal<number | undefined>(undefined);

  constructor() {
    afterNextRender(() => this.today.set(new Date().getDay() || 7));
  }
}
