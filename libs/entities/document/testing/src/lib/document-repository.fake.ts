import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { DocumentRepository } from '@marketplace/entities/document/data-access';
import {
  Document,
  DocumentDraft,
  DOCUMENT_KIND,
} from '@marketplace/entities/document/model';
import { documentMother } from './document.mother';

/** Keeps documents in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class DocumentRepositoryFake extends KindRepositoryFake<
  Document,
  DocumentDraft
> {
  readonly kind = DOCUMENT_KIND;
  protected readonly mother = documentMother;
}

export function provideDocumentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    DocumentRepositoryFake,
    { provide: DocumentRepository, useExisting: DocumentRepositoryFake },
  ]);
}
