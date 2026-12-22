import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import { wantsModels } from '../file';

/** File beside the search results. */
@Component({
  selector: 'field-file-filter',
  imports: [Switch, TextPipe],
  template: `
    <ds-switch
      [checked]="value()"
      (checkedChange)="valueChange.emit($event || undefined)"
    >
      {{ (isModels() ? 'Only with a 3D model' : 'Only with a file') | text }}
    </ds-switch>
  `,
})
export class FileFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean, unknown>(false, {
    transform: (value) => value === true,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly isModels = computed(() =>
    wantsModels(this.attribute().settings),
  );
}
