import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  contentChild,
  input,
  model,
} from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';

/**
 * A row that moves past without end. Its content comes in an `<ng-template>`,
 * because it is drawn twice to close the gap. It waits while someone points at
 * it or tabs into it, and stands still for people who asked for less movement.
 */
@Component({
  selector: 'ds-marquee',
  imports: [Icon, NgTemplateOutlet],
  templateUrl: './marquee.html',
  styleUrl: './marquee.scss',
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    '[class.paused]': 'paused()',
    '[style.--duration]': 'seconds() + "s"',
    '[style.--direction]': 'reverse() ? "reverse" : null',
  },
})
export class Marquee {
  /** What is moving past, for screen readers. */
  readonly label = input.required<string>();
  /** The names of the button that stops it and starts it again. */
  readonly pauseLabel = input.required<string>();
  readonly playLabel = input.required<string>();
  /** How long one round takes. */
  readonly seconds = input(40);
  readonly reverse = input(false);
  readonly paused = model(false);

  protected readonly content = contentChild.required(TemplateRef);
}
