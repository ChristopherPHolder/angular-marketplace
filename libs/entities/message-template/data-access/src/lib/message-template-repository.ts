import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  MessageTemplate,
  MessageTemplateDraft,
  MESSAGE_TEMPLATE_KIND,
} from '@marketplace/entities/message-template/model';

/** The messages of the current market, from our own backend. */
@Service()
export class MessageTemplateRepository extends KindRepository<
  MessageTemplate,
  MessageTemplateDraft
> {
  readonly kind = MESSAGE_TEMPLATE_KIND;
}
