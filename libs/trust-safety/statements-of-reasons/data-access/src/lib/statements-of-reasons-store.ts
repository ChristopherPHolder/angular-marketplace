import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { PolicyLoader } from '@marketplace/entities/policy/data-access';

/** The reasons we owe people we restrict. */
@Service()
export class StatementsOfReasonsStore extends KindStore<
  Document,
  DocumentDraft
> {
  protected readonly domain = 'trust-safety/statements-of-reasons';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['review', 'final', 'archived'] as const;
  readonly policies = moreOf(PolicyLoader);
  readonly policy = oneOf(PolicyLoader);
}
