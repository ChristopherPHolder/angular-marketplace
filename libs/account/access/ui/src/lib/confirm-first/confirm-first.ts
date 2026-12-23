import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/** Takes the place of something sensitive until somebody confirmed that it is them. */
@Component({
  selector: 'account-confirm-first',
  imports: [Button, Icon, TextPipe],
  template: `<ds-icon name="lock" [size]="28" />
    <p>{{ message() | text }}</p>
    <button dsButton type="button" (click)="asked.emit()">
      {{ 'Confirm that it’s you' | text }}
    </button>`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 6);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    p {
      margin: 0;
      max-inline-size: 60ch;
    }
  `,
})
export class ConfirmFirst {
  /** Why we ask, in English. */
  readonly message = input.required<string>();
  readonly asked = output();
}
