import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  MessageTemplate,
  MessageTemplateDraft,
} from '@marketplace/entities/message-template/model';
import {
  MessageTemplateLoader,
  MessageTemplateRepository,
} from '@marketplace/entities/message-template/data-access';

/** The messages the market sends by email. */
@Service()
export class EmailsStore extends KindStore<
  MessageTemplate,
  MessageTemplateDraft
> {
  protected readonly domain = 'content/emails';
  protected readonly loader = inject(MessageTemplateLoader);
  protected readonly repository = inject(MessageTemplateRepository);
  protected override readonly moves = ['active', 'paused', 'archived'] as const;
}
