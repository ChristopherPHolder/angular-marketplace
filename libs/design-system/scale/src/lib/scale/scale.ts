import { Component, input } from '@angular/core';

/** A few levels in a row, with the one something is at marked. */
@Component({
  selector: 'ds-scale',
  template: `
    <ol [attr.aria-label]="label()">
      @for (level of levels(); track level) {
        <li [attr.aria-current]="$index === current() || null">
          <span>{{ level }}</span>
        </li>
      }
    </ol>
  `,
  styleUrl: './scale.scss',
})
export class Scale {
  /** What is measured, for screen readers. */
  readonly label = input.required<string>();
  /** The lowest first. */
  readonly levels = input.required<readonly string[]>();
  /** Counted from 0. */
  readonly current = input.required<number>();
}
