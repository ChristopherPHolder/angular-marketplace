import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Document } from '@marketplace/entities/document/model';
import { DocumentTitlePipe } from '@marketplace/entities/document/ui';

/** Tells one of the documents from the others. */
@Component({
  selector: 'content-print-layouts-page-item',
  imports: [DocumentTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="file" [size]="20" /></span>
    <div>
      <strong>{{ document() | documentTitle }}</strong>
      <small>
        @if (document().ownerId) {
          <span>{{ document().ownerName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class PrintLayoutsPageItem {
  readonly document = input.required<Document>();
}
