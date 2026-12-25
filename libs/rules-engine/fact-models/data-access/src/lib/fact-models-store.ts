import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Document, DocumentDraft } from '@marketplace/entities/document/model';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';

/** The things a rule is allowed to know about. */
@Service()
export class FactModelsStore extends KindStore<Document, DocumentDraft> {
  protected readonly domain = 'rules-engine/fact-models';
  protected readonly loader = inject(DocumentLoader);
  protected readonly repository = inject(DocumentRepository);
  protected override readonly moves = ['review', 'final', 'archived'] as const;
  readonly businessRules = moreOf(BusinessRuleLoader);
  readonly businessRule = oneOf(BusinessRuleLoader);
}
