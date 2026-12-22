import { Component, input, signal } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { MaskedPipe } from '../masked-pipe';
import { readSerialNumber } from '../serial-number';

/** On the page of a listing. Shown only when asked for, as fakes copy real numbers. */
@Component({
  selector: 'field-serial-number-display',
  imports: [Button, MaskedPipe, TextPipe],
  template: `
    @if (value(); as number) {
      <code>{{ isShown() ? number : (number | masked) }}</code>
      <button
        dsButton
        type="button"
        variant="ghost"
        size="small"
        [attr.aria-pressed]="isShown()"
        (click)="isShown.set(!isShown())"
      >
        {{ (isShown() ? 'Hide' : 'Show') | text }}
      </button>
    }
  `,
  styles: `
    code {
      font-size: 1em;
      overflow-wrap: anywhere;
    }
  `,
})
export class SerialNumberDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSerialNumber,
  });

  protected readonly isShown = signal(false);
}
