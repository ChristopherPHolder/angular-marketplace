import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';

/** Table beside the search results. */
@Component({
  selector: 'field-table-filter',
  imports: [Switch, TextPipe],
  template: `
    <ds-switch
      [checked]="value()"
      (checkedChange)="valueChange.emit($event || undefined)"
    >
      {{ 'Only with {name}' | text: { name: (attribute().label | text) } }}
    </ds-switch>
  `,
})
export class TableFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean, unknown>(false, {
    transform: (value) => value === true,
  });
  readonly valueChange = output<FilterValue | undefined>();
}
