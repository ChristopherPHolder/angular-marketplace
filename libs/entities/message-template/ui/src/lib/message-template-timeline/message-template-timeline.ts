import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** Messages in the order of changed, month by month. */
@Component({
  selector: 'entity-message-template-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MessageTemplateTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './message-template-timeline.html',
  styleUrl: './message-template-timeline.scss',
})
export class MessageTemplateTimeline {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.messageTemplates()
      .filter((one) => one.updatedAt)
      .sort((a, b) => (a.updatedAt ?? '').localeCompare(b.updatedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, MessageTemplate[]>();
    for (const one of dated) {
      const month = (one.updatedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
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
}
