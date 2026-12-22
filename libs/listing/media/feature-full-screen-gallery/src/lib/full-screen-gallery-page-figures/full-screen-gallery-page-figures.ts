import { Component, Signal, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Stat, StatGroup } from '@marketplace/design-system/stat';

const FIGURES = [
  { status: 'processing', label: 'Processing' },
  { status: 'ready', label: 'Ready' },
  { status: 'rejected', label: 'Rejected' },
  { status: 'archived', label: 'Archived' },
] as const;

/** How many files there are in each state. */
@Component({
  selector: 'listing-full-screen-gallery-page-figures',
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
export class FullScreenGalleryPageFigures {
  readonly counts =
    input.required<
      Readonly<
        Record<(typeof FIGURES)[number]['status'], Signal<number | undefined>>
      >
    >();

  protected readonly figures = FIGURES;
}
