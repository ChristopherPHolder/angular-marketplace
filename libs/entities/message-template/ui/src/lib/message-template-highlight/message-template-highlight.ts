import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { MessageTemplate } from '@marketplace/entities/message-template/model';

/** What people look for in a message. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-message-template-highlight',
  imports: [TextPipe],
  templateUrl: './message-template-highlight.html',
})
export class MessageTemplateHighlight {
  readonly messageTemplate = input.required<MessageTemplate>();
}
