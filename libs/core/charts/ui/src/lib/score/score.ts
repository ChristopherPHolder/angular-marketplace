import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import { Progress } from '@marketplace/design-system/progress';

/** One of the things a score is made of. */
export interface ScorePart {
  readonly name: string;
  /** From 0 to 100. */
  readonly share: number;
  /** Why it is that much. */
  readonly text: string;
}

/** A score in a ring, what it means, and what it is made of. */
@Component({
  selector: 'core-score',
  imports: [Meter, Progress, TextPipe],
  template: `
    <ds-progress shape="ring" [label]="label()" [value]="score()">
      <strong>{{ score() }}</strong>
    </ds-progress>
    <div>
      <h3>{{ verdict() | text }}</h3>
      <ul>
        @for (part of parts(); track part.name) {
          <li>
            <span>{{ part.name | text }}</span>
            <ds-meter
              [hideText]="true"
              [label]="part.name | text"
              [value]="part.share"
            />
            <small>{{ part.text | text }}</small>
          </li>
        }
      </ul>
    </div>
  `,
  styleUrl: './score.scss',
})
export class Score {
  /** What the score is about, for people who can't see the ring. */
  readonly label = input.required<string>();
  /** From 0 to 100. */
  readonly score = input.required<number>();
  /** The score in words. */
  readonly verdict = input.required<string>();
  readonly parts = input<readonly ScorePart[]>([]);
}
