import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  DOCUMENT_STATUSES,
  Document,
  nextDocumentStatuses,
} from '@marketplace/entities/document/model';

/** Every status one document can have, where it is now and what may come next. */
@Component({
  selector: 'entity-document-flow',
  imports: [TextPipe],
  templateUrl: './document-flow.html',
  styleUrl: './document-flow.scss',
})
export class DocumentFlow {
  readonly document = input.required<Document>();

  protected readonly looking = linkedSignal(() => this.document().status);
  protected readonly steps = computed(() => {
    const next = nextDocumentStatuses(this.document());
    return DOCUMENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.document().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextDocumentStatuses({
      ...this.document(),
      status: this.looking(),
    });
    return DOCUMENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
