import { Component, Signal, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Stat, StatGroup } from '@marketplace/design-system/stat';

const FIGURES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'live', label: 'Live' },
  { status: 'reserved', label: 'Reserved' },
] as const;

/** How many listings there are in each state. */
@Component({
  selector: 'listing-price-guide-page-figures',
  imports: [NumberPipe, Stat, StatGroup, TextPipe],
  template: `<ds-stat-group divided>
    @for (figure of figures; track figure.status) {
      <ds-stat
        [label]="figure.label | text"
        [value]="counts()[figure.status]() ?? 0 | number"
      />
    }
  </ds-stat-group>`,
  styles: `
    :host {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
  `,
})
export class PriceGuidePageFigures {
  readonly counts =
    input.required<
      Readonly<
        Record<(typeof FIGURES)[number]['status'], Signal<number | undefined>>
      >
    >();

  protected readonly figures = FIGURES;
}
