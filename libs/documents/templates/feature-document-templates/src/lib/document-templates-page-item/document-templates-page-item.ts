import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Document } from '@marketplace/entities/document/model';
import { DocumentTitlePipe } from '@marketplace/entities/document/ui';

/** Tells one of the documents from the others. */
@Component({
  selector: 'documents-document-templates-page-item',
  imports: [DocumentTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="file" [size]="20" /></span>
    <div>
      <strong>{{ document() | documentTitle }}</strong>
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
  `,
})
export class DocumentTemplatesPageItem {
  readonly document = input.required<Document>();
}
