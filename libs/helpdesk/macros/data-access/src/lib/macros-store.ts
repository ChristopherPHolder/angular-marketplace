import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  MessageTemplate,
  MessageTemplateDraft,
} from '@marketplace/entities/message-template/model';
import {
  MessageTemplateLoader,
  MessageTemplateRepository,
} from '@marketplace/entities/message-template/data-access';
import { CaseLoader } from '@marketplace/entities/case/data-access';

/** Answers written once and used often. */
@Service()
export class MacrosStore extends KindStore<
  MessageTemplate,
  MessageTemplateDraft
> {
  protected readonly domain = 'helpdesk/macros';
  protected readonly loader = inject(MessageTemplateLoader);
  protected readonly repository = inject(MessageTemplateRepository);
  protected override readonly moves = ['active', 'paused', 'archived'] as const;
  readonly cases = moreOf(CaseLoader);
  readonly supportCase = oneOf(CaseLoader);
}
