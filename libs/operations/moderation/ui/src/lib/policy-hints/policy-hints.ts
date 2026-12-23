import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { PolicyHint } from '@marketplace/operations/moderation/util';

/** What the house rules found in a listing. Each can become the reason to say no. */
@Component({
  selector: 'operations-policy-hints',
  imports: [Icon, TextPipe],
  template: `@if (hints().length) {
      <ul [attr.aria-label]="'What our rules found' | text">
        @for (hint of hints(); track hint.id) {
          <li [class.serious]="hint.isSerious">
            <ds-icon [name]="hint.isSerious ? 'flag' : 'info'" [size]="18" />
            <span>{{ hint.label | text: hint.values }}</span>
            @if (canUse()) {
              <button type="button" (click)="used.emit(hint)">
                {{ 'Say no because of this' | text }}
              </button>
            }
          </li>
        }
      </ul>
    } @else {
      <p>
        <ds-icon name="check" [size]="18" />
        {{ 'Our rules found nothing.' | text }}
      </p>
    }`,
  styleUrl: './policy-hints.scss',
})
export class PolicyHints {
  readonly hints = input.required<readonly PolicyHint[]>();
  /** Whether there is something to decide. */
  readonly canUse = input(false);
  readonly used = output<PolicyHint>();
}
