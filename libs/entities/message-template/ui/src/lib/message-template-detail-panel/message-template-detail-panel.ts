import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MessageTemplate,
} from '@marketplace/entities/message-template/model';

import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** Everything about one message beside a list, in groups that fold. */
@Component({
  selector: 'entity-message-template-detail-panel',
  imports: [DatePipe, MessageTemplateTitlePipe, NumberPipe, TextPipe],
  templateUrl: './message-template-detail-panel.html',
  styleUrl: './message-template-detail-panel.scss',
})
export class MessageTemplateDetailPanel {
  readonly messageTemplate = input.required<MessageTemplate>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MESSAGE_TEMPLATE_PURPOSE_OPTIONS =
    MESSAGE_TEMPLATE_PURPOSE_OPTIONS;
  protected readonly MESSAGE_TEMPLATE_CHANNEL_OPTIONS =
    MESSAGE_TEMPLATE_CHANNEL_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.messageTemplate().id);
    this.copied.set(true);
  }
}
