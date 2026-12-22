import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';

/** Video beside the search results. */
@Component({
  selector: 'field-video-filter',
  imports: [Switch, TextPipe],
  template: `
    <ds-switch
      [checked]="value()"
      (checkedChange)="valueChange.emit($event || undefined)"
    >
      {{ 'Only with a video' | text }}
    </ds-switch>
  `,
})
export class VideoFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean, unknown>(false, {
    transform: (value) => value === true,
  });
  readonly valueChange = output<FilterValue | undefined>();
}
