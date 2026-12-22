import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Stat, StatGroup } from '@marketplace/design-system/stat';

/** How many files there are. */
@Component({
  selector: 'listing-full-screen-gallery-page-figures',
  imports: [NumberPipe, Stat, StatGroup, TextPipe],
  template: `<ds-stat-group divided>
    <ds-stat [label]="'Files' | text" [value]="total() ?? 0 | number" />
  </ds-stat-group>`,
  styles: `
    :host {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
  `,
})
export class FullScreenGalleryPageFigures {
  readonly total = input<number>();
}
