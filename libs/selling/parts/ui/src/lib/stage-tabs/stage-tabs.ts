import { Component, Signal, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

export interface StageTab {
  readonly value: string;
  /** In English, for the `text` pipe. */
  readonly label: string;
  /** How many there are. Missing while nobody knows. */
  readonly count?: Signal<number | undefined>;
}

/** What waits, what runs and what is over, with how many there are of each. */
@Component({
  selector: 'selling-stage-tabs',
  imports: [TextPipe],
  template: `<ul [attr.aria-label]="'Status' | text">
    <li>
      <button
        type="button"
        [attr.aria-pressed]="!value()"
        (click)="value.set('')"
      >
        {{ 'All' | text }}
      </button>
    </li>
    @for (tab of tabs(); track tab.value) {
      <li>
        <button
          type="button"
          [attr.aria-pressed]="value() === tab.value"
          (click)="value.set(tab.value)"
        >
          {{ tab.label | text }}
          @if (tab.count?.(); as count) {
            <span>{{ count }}</span>
          }
        </button>
      </li>
    }
  </ul>`,
  styleUrl: './stage-tabs.scss',
})
export class StageTabs {
  readonly tabs = input.required<readonly StageTab[]>();
  /** An empty text for all of them. */
  readonly value = model('');
}
