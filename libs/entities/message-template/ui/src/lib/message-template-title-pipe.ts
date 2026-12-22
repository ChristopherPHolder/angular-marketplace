import { Pipe, PipeTransform } from '@angular/core';
import {
  MessageTemplate,
  messageTemplateTitle,
} from '@marketplace/entities/message-template/model';

/** What it is called: `{{ messageTemplate | messageTemplateTitle }}`. Nothing while there is none. */
@Pipe({ name: 'messageTemplateTitle' })
export class MessageTemplateTitlePipe implements PipeTransform {
  transform(messageTemplate: MessageTemplate | null | undefined): string {
    return messageTemplate ? messageTemplateTitle(messageTemplate) : '';
  }
}
