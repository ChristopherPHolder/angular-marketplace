import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { readYesOrNo } from '../yes-or-no';

/** Yes or no on the page of a listing. */
@Component({
  selector: 'field-yes-or-no-display',
  imports: [Icon, TextPipe],
  template: `
    @if (value() !== undefined) {
      <ds-icon [name]="value() ? 'check' : 'close'" [class.yes]="value()" />
      {{ (value() ? 'Yes' : 'No') | text }}
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--space);
    }
    ds-icon {
      color: var(--color-text-muted);
    }
    .yes {
      color: var(--color-success);
    }
  `,
})
export class YesOrNoDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean | undefined, unknown>(undefined, {
    transform: readYesOrNo,
  });
}
