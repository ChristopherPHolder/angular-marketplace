import { Component, input } from '@angular/core';

export type TimelineState = 'done' | 'current' | 'upcoming';

@Component({
  selector: 'ds-timeline-item',
  templateUrl: './timeline-item.html',
  styleUrl: './timeline-item.scss',
  host: {
    role: 'listitem',
    '[class]': 'state()',
    '[attr.aria-current]': 'state() === "current" ? "step" : null',
  },
})
export class TimelineItem {
  readonly heading = input.required<string>();
  /** Written for people, such as `Tuesday, 14:30`. */
  readonly time = input<string>();
  /** The same for machines, such as `2027-03-02T14:30`. */
  readonly dateTime = input<string>();
  readonly state = input<TimelineState>('done');
  /** Read out behind the heading, for people who can't see the color. */
  readonly stateLabel = input<string>();
}
