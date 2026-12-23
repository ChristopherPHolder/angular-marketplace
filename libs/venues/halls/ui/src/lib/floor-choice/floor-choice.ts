import { Component, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { HallPlan } from '@marketplace/toolkit/hall-plan';

/** Goes from floor to floor. Nothing, when there is only one. */
@Component({
  selector: 'venues-floor-choice',
  imports: [SegmentedControl, SegmentedOption, TextPipe],
  template: `
    @if ((plan().floors?.length ?? 0) > 1) {
      <ds-segmented-control
        [label]="'Floor' | text"
        [value]="floor() ?? plan().floors?.[0] ?? ''"
        (valueChange)="floor.set($event)"
      >
        @for (one of plan().floors; track one) {
          <ds-segmented-option [value]="one">{{ one }}</ds-segmented-option>
        }
      </ds-segmented-control>
    }
  `,
})
export class FloorChoice {
  readonly plan = input.required<Pick<HallPlan, 'floors'>>();
  readonly floor = model<string>();
}
