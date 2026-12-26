import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';

/** Sticking a name on boxes and folders. */
@Service()
export class LabelsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'documents/labels';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
}
