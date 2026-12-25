import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ClockPipe } from '@marketplace/fields/shared';
import { OpeningWeek } from '../opening-week/opening-week';
import { ScheduleEntry, byDay, readSchedule, showsOpening } from '../schedule';
import { WeekdayPipe } from '../weekday-pipe';

/** On the page of a listing: what takes place, day by day, or the whole week with its opening hours. */
@Component({
  selector: 'field-schedule-display',
  imports: [ClockPipe, OpeningWeek, TextPipe, WeekdayPipe],
  templateUrl: './schedule-display.html',
  styles: `
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 13em), 1fr));
      gap: calc(var(--space) * 3);
      margin: 0;
    }
    dl > div {
      padding-block-start: calc(var(--space) * 2);
      border-block-start: 2px solid var(--color-primary);
    }
    dt {
      font-weight: 600;
    }
    dd {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 2);
      margin: var(--space) 0 0;
    }
    .time {
      color: var(--color-text-muted);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class ScheduleDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly ScheduleEntry[] | undefined, unknown>(
    undefined,
    { transform: readSchedule },
  );

  protected readonly isOpening = computed(() =>
    showsOpening(this.attribute().settings),
  );
  protected readonly days = computed(() => byDay(this.value() ?? []));
}
