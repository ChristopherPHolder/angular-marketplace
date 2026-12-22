import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { DocumentsOptions } from '../documents-options';
import { DocumentsRecord } from '../documents-record';

/** Along a line, in the order it happened. */
@Component({
  selector: 'listing-documents-timeline',
  imports: [NumberPipe, TextPipe, Timeline, TimelineItem],
  template: `<ds-timeline [label]="options().title | text">
    @for (row of rows(); track $index) {
      <ds-timeline-item [heading]="row.name">
        <p>
          <span>{{ row.says }}</span> <span>{{ row.pages | number }}</span>
        </p>
      </ds-timeline-item>
    }
  </ds-timeline>`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 4);
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class DocumentsTimeline {
  readonly options = input.required<DocumentsOptions>();
  readonly rows = input.required<readonly DocumentsRecord[]>();
}
