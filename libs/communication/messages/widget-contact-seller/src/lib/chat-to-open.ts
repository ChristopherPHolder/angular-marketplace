import { InjectionToken } from '@angular/core';
import { ChatSubject } from '@marketplace/communication/messages/data-access';

export interface ChatToOpen {
  readonly subject: ChatSubject;
  /** Said as soon as we know whether there is a conversation already. */
  readonly text?: string;
}

export const CHAT_TO_OPEN = new InjectionToken<ChatToOpen>('ChatToOpen');
