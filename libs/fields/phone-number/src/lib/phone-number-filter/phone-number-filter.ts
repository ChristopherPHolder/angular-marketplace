import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';

/** Phone number beside the search results. */
@Component({
  selector: 'field-phone-number-filter',
  imports: [Switch, TextPipe],
  template: `
    <ds-switch
      [checked]="value()"
      (checkedChange)="valueChange.emit($event || undefined)"
    >
      {{ 'Only sellers you can call' | text }}
    </ds-switch>
  `,
})
export class PhoneNumberFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean, unknown>(false, {
    transform: (value) => value === true,
  });
  readonly valueChange = output<FilterValue | undefined>();
}
