import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge, BadgeTone } from '@marketplace/design-system/badge';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';

interface Status {
  readonly value: string;
  readonly label: string;
  readonly tone?: BadgeTone;
}

/**
 * How far something is on its usual way, such as from “Placed” to “Delivered”.
 * What left that way, because it was cancelled for example, only says so.
 */
@Component({
  selector: 'core-status-way',
  imports: [Badge, TextPipe, Timeline, TimelineItem],
  template: `@if (at() < 0) {
      <ds-badge [tone]="now()?.tone ?? 'neutral'">{{
        now()?.label ?? status() | text
      }}</ds-badge>
    } @else {
      <ds-timeline [label]="'Progress' | text" orientation="horizontal">
        @for (stop of stops(); track stop.value) {
          <ds-timeline-item
            [heading]="stop.label | text"
            [state]="stop.state"
          />
        }
      </ds-timeline>
    }`,
})
export class StatusWay {
  readonly status = input.required<string>();
  /** Every status there is, with its name. */
  readonly statuses = input.required<readonly Status[]>();
  /** The usual ones, from the first to the last. */
  readonly way = input.required<readonly string[]>();

  protected readonly at = computed(() => this.way().indexOf(this.status()));
  protected readonly now = computed(() => this.named(this.status()));
  protected readonly stops = computed(() =>
    this.way().map((value, index) => ({
      value,
      label: this.named(value)?.label ?? value,
      state:
        index < this.at()
          ? ('done' as const)
          : index === this.at()
            ? ('current' as const)
            : ('upcoming' as const),
    })),
  );

  private named(value: string): Status | undefined {
    return this.statuses().find((status) => status.value === value);
  }
}
