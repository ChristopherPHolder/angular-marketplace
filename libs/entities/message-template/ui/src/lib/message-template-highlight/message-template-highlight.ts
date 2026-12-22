import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { MessageTemplate } from '@marketplace/entities/message-template/model';

/** What people look for in a message. Every larger view has it in it. */
@Component({
  selector: 'entity-message-template-highlight',
  imports: [TextPipe],
  templateUrl: './message-template-highlight.html',
  styleUrl: './message-template-highlight.scss',
})
export class MessageTemplateHighlight {
  readonly messageTemplate = input.required<MessageTemplate>();
}
