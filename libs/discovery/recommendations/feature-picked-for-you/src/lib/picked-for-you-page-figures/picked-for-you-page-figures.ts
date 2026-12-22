import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Stat, StatGroup } from '@marketplace/design-system/stat';

/** How many listings there are. */
@Component({
  selector: 'discovery-picked-for-you-page-figures',
  imports: [NumberPipe, Stat, StatGroup, TextPipe],
  template: `<ds-stat-group divided>
    <ds-stat [label]="'Listings' | text" [value]="total() ?? 0 | number" />
  </ds-stat-group>`,
  styles: `
    :host {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
  `,
})
export class PickedForYouPageFigures {
  readonly total = input<number>();
}
