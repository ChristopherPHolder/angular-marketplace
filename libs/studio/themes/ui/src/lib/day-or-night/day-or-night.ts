import { Component, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';

/** Which colors somebody looks at: those by day, or those for devices that are dark. */
@Component({
  selector: 'studio-day-or-night',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `<ds-segmented-control
    size="small"
    [label]="'Time of day' | text"
    [(value)]="time"
  >
    <ds-segmented-option value="day">{{ 'By day' | text }}</ds-segmented-option>
    <ds-segmented-option value="night">{{
      'At night' | text
    }}</ds-segmented-option>
  </ds-segmented-control>`,
})
export class DayOrNight {
  readonly time = model<string>('day');
}
