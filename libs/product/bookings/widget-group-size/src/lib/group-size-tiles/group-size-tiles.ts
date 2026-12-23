import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { GroupSizeChoice } from '../group-size-choice';
import { GroupSizeOptions } from '../group-size-options';

/** Large tiles beside each other. */
@Component({
  selector: 'product-group-size-tiles',
  imports: [TextPipe],
  template: `<div
    class="tiles"
    role="group"
    [attr.aria-label]="options().title | text"
  >
    @for (choice of choices(); track choice.id) {
      <button
        type="button"
        [attr.aria-pressed]="choice.id === chosen()"
        (click)="picked.emit(choice.id)"
      >
        <strong>{{ choice.name }}</strong>
        <small>{{ choice.text }}</small>
      </button>
    }
  </div>`,
  styles: `
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    button {
      display: grid;
      align-content: start;
      gap: var(--space);
      min-block-size: 6rem;
      padding: calc(var(--space) * 4);
      border: 2px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }
    button[aria-pressed='true'] {
      border-color: var(--color-primary);
      background: color-mix(
        in srgb,
        var(--color-primary) 8%,
        var(--color-surface)
      );
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class GroupSizeTiles {
  readonly options = input.required<GroupSizeOptions>();
  readonly choices = input.required<readonly GroupSizeChoice[]>();
  readonly chosen = input.required<string>();
  readonly picked = output<string>();
}
