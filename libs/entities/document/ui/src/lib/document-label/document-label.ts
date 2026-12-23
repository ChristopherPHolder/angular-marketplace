import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  DOCUMENT_STATUSES,
  Document,
  documentOption,
} from '@marketplace/entities/document/model';

/** Where it stands, in a word and a color: draft, in review, final, expired, archived, deleted. */
@Component({
  selector: 'entity-document-label',
  imports: [Badge, TextPipe],
  templateUrl: './document-label.html',
  styleUrl: './document-label.scss',
})
export class DocumentLabel {
  readonly document = input.required<Document>();

  protected readonly status = computed(() =>
    documentOption(DOCUMENT_STATUSES, this.document().status),
  );
}
