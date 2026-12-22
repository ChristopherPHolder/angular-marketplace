import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';

export interface Moment {
  readonly label: string;
  /** Nothing while it isn't known. Such moments are left out. */
  readonly at: string | undefined;
}

/** When things happened, and when they will. The next one stands out. */
@Component({
  selector: 'core-moments',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem],
  template: `<ds-timeline [label]="label() | text">
    @for (moment of known(); track moment.label) {
      <ds-timeline-item
        [heading]="moment.label | text"
        [time]="moment.at | date"
        [dateTime]="moment.at"
        [state]="moment.state"
      />
    }
  </ds-timeline>`,
})
export class Moments {
  /** In any order. */
  readonly moments = input.required<readonly Moment[]>();
  readonly label = input('What happened when');

  protected readonly known = computed(() => {
    const now = Date.now();
    const known = this.moments()
      .flatMap(({ label, at }) => (at ? [{ label, at }] : []))
      .sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
    const next = known.find(({ at }) => Date.parse(at) > now);
    return known.map((moment) => ({
      ...moment,
      state:
        moment === next
          ? ('current' as const)
          : Date.parse(moment.at) <= now
            ? ('done' as const)
            : ('upcoming' as const),
    }));
  });
}
