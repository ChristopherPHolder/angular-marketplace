import { Component, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** A few answers to pick one from, as buttons that stay pressed. */
@Component({
  selector: 'search-voice-search-choice-list',
  imports: [TextPipe],
  template: `<div role="group" [attr.aria-label]="label()">
    @for (option of options(); track option) {
      <button
        type="button"
        [attr.aria-pressed]="option === value()"
        (click)="value.set(option)"
      >
        {{ option | text }}
      </button>
    }
  </div>`,
  styles: `
    div {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    button {
      min-block-size: 2.5rem;
      padding-inline: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    [aria-pressed='true'] {
      border-color: var(--color-primary);
      box-shadow: inset 0 0 0 1px var(--color-primary);
    }
    @media (pointer: coarse) {
      button {
        min-block-size: 44px;
      }
    }
  `,
})
export class VoiceSearchChoiceList {
  readonly label = input.required<string>();
  readonly options = input.required<readonly string[]>();
  readonly value = model('');
}
