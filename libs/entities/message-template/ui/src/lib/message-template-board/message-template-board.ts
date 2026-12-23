import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MESSAGE_TEMPLATE_STATUSES,
  MessageTemplate,
} from '@marketplace/entities/message-template/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** Messages in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-message-template-board',
  imports: [MarketLink, MessageTemplateTitlePipe, NumberPipe, TextPipe],
  templateUrl: './message-template-board.html',
  styleUrl: './message-template-board.scss',
})
export class MessageTemplateBoard {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    MESSAGE_TEMPLATE_STATUSES.map((status) => {
      const all = this.messageTemplates().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.sent ?? 0), 0),
      };
    }),
  );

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
}
