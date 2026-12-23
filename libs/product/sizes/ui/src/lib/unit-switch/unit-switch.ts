import { Component, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';

/** Centimeters or inches, whichever is on somebody's tape. */
@Component({
  selector: 'product-unit-switch',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `
    <ds-segmented-control
      size="small"
      [label]="'Measures' | text"
      [value]="unit()"
      (valueChange)="unit.set($event === 'in' ? 'in' : 'cm')"
    >
      <ds-segmented-option value="cm">cm</ds-segmented-option>
      <ds-segmented-option value="in">in</ds-segmented-option>
    </ds-segmented-control>
  `,
})
export class UnitSwitch {
  readonly unit = model.required<'cm' | 'in'>();
}
