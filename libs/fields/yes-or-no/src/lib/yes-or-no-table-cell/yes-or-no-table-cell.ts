import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { readYesOrNo } from '../yes-or-no';

/** Yes or no in a table, one line high. */
@Component({
  selector: 'field-yes-or-no-table-cell',
  imports: [Icon, TextPipe],
  template: `
    @if (value() !== undefined) {
      <ds-icon
        [name]="value() ? 'check' : 'minus'"
        [label]="(value() ? 'Yes' : 'No') | text"
      />
    }
  `,
  styles: `
    :host {
      display: block;
      text-align: center;
    }
  `,
})
export class YesOrNoTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean | undefined, unknown>(undefined, {
    transform: readYesOrNo,
  });
}
