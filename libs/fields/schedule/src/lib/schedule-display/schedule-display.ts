import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ClockPipe } from '../clock-pipe';
import { ScheduleEntry, byDay, readSchedule } from '../schedule';
import { WeekdayPipe } from '../weekday-pipe';

/** On the page of a listing: what takes place, day by day. */
@Component({
  selector: 'field-schedule-display',
  imports: [ClockPipe, TextPipe, WeekdayPipe],
  template: `
    @if (value()) {
      <dl>
        @for (day of days(); track day.weekday) {
          <div>
            <dt>{{ day.weekday | weekday }}</dt>
            @for (entry of day.entries; track $index) {
              <dd>
                <span class="time">
                  {{ entry.starts | clock }}
                  @if (entry.ends; as ends) {
                    – {{ ends | clock }}
                  }
                </span>
                @if (entry.title; as title) {
                  <span>{{ title | text }}</span>
                }
              </dd>
            }
          </div>
        }
      </dl>
    }
  `,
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

  protected readonly days = computed(() => byDay(this.value() ?? []));
}
