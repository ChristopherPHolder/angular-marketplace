import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';

/** Under a price: turns what somebody put together into an offer. */
@Component({
  selector: 'services-ask-for-offer',
  imports: [Alert, Button, TextPipe],
  template: `
    @if (problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }
    <button
      type="button"
      dsButton
      wide
      [loading]="busy()"
      (click)="asked.emit()"
    >
      {{ label() | text }}
    </button>
    <p>
      {{
        'An example with made-up prices. You decide once you have the offer.'
          | text
      }}
    </p>
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }

    p {
      margin: 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class AskForOffer {
  readonly label = input.required<string>();
  readonly busy = input(false);
  /** Why it didn't work the last time. */
  readonly problem = input<string>();
  readonly asked = output<void>();
}
