import { Component, input } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Stat, StatGroup } from '@marketplace/design-system/stat';

/** Large numbers beside each other, with a line between them. */
@Component({
  selector: 'discovery-market-highlights-full',
  imports: [NumberPipe, Stat, StatGroup, TextPipe],
  template: `<ds-stat-group divided>
    @for (figure of figures(); track figure.label) {
      <ds-stat [label]="figure.label | text" [value]="figure.value | number" />
    }
  </ds-stat-group>`,
})
export class MarketHighlightsFull {
  readonly figures = input.required<readonly ChartSlice[]>();
}
