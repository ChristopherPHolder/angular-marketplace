import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  MESSAGE_TEMPLATE_STATUSES,
  MessageTemplate,
  nextMessageTemplateStatuses,
} from '@marketplace/entities/message-template/model';

/** Every status one message can have, where it is now and what may come next. */
@Component({
  selector: 'entity-message-template-flow',
  imports: [TextPipe],
  templateUrl: './message-template-flow.html',
  styleUrl: './message-template-flow.scss',
})
export class MessageTemplateFlow {
  readonly messageTemplate = input.required<MessageTemplate>();

  protected readonly looking = linkedSignal(
    () => this.messageTemplate().status,
  );
  protected readonly steps = computed(() => {
    const next = nextMessageTemplateStatuses(this.messageTemplate());
    return MESSAGE_TEMPLATE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.messageTemplate().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextMessageTemplateStatuses({
      ...this.messageTemplate(),
      status: this.looking(),
    });
    return MESSAGE_TEMPLATE_STATUSES.filter(({ value }) =>
      next.includes(value),
    );
  });
}
