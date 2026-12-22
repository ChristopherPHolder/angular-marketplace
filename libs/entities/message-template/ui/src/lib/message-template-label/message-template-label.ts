import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  MESSAGE_TEMPLATE_STATUSES,
  MessageTemplate,
  messageTemplateOption,
} from '@marketplace/entities/message-template/model';

/** Where it stands, in a word and a color: draft, waiting for approval, being sent, paused, archived. */
@Component({
  selector: 'entity-message-template-label',
  imports: [Badge, TextPipe],
  templateUrl: './message-template-label.html',
  styleUrl: './message-template-label.scss',
})
export class MessageTemplateLabel {
  readonly messageTemplate = input.required<MessageTemplate>();

  protected readonly status = computed(() =>
    messageTemplateOption(
      MESSAGE_TEMPLATE_STATUSES,
      this.messageTemplate().status,
    ),
  );
}
