import { Pipe, PipeTransform } from '@angular/core';
import {
  Conversation,
  conversationTitle,
} from '@marketplace/entities/conversation/model';

/** What it is called: `{{ conversation | conversationTitle }}`. Nothing while there is none. */
@Pipe({ name: 'conversationTitle' })
export class ConversationTitlePipe implements PipeTransform {
  transform(conversation: Conversation | null | undefined): string {
    return conversation ? conversationTitle(conversation) : '';
  }
}
