import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { MessageTemplate } from '@marketplace/entities/message-template/model';
import { MessageTemplateRepository } from './message-template-repository';

/** Loads messages for a page, and follows what is asked for. */
@Service()
export class MessageTemplateLoader extends KindLoader<MessageTemplate> {
  protected readonly repository = inject(MessageTemplateRepository);
}
