import {
  Component,
  afterNextRender,
  computed,
  input,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Table } from '@marketplace/design-system/table';
import { ClockPipe } from '@marketplace/fields/shared';
import { ScheduleEntry, weekOf } from '../schedule';
import { WeekdayPipe } from '../weekday-pipe';

/** The whole week with its opening hours, with the current day standing out. */
@Component({
  selector: 'field-opening-week',
  imports: [ClockPipe, Table, TextPipe, WeekdayPipe],
  templateUrl: './opening-week.html',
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
export class OpeningWeek {
  readonly label = input.required<string>();
  readonly hours = input.required<readonly ScheduleEntry[]>();

  protected readonly week = computed(() => weekOf(this.hours()));
  /** Only in the browser: the server doesn't know which day it is for the visitor. */
  protected readonly today = signal<number | undefined>(undefined);

  constructor() {
    afterNextRender(() => this.today.set(new Date().getDay() || 7));
  }
}
