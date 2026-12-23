import { Component, computed, input } from '@angular/core';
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

/** All messages as one table for paper, with sums below. */
@Component({
  selector: 'entity-message-template-list-sheet',
  imports: [DatePipe, MessageTemplateTitlePipe, NumberPipe, TextPipe],
  templateUrl: './message-template-list-sheet.html',
  styleUrl: './message-template-list-sheet.scss',
})
export class MessageTemplateListSheet {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.messageTemplates();
    return {
      sent: all.reduce((total, one) => total + (one.sent ?? 0), 0),
    };
  });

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

  protected print(): void {
    globalThis.print?.();
  }
}
