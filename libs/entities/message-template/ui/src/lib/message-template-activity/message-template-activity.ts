import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { MessageTemplate } from '@marketplace/entities/message-template/model';

import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** What happened to one message and what is still ahead, from its dates. */
@Component({
  selector: 'entity-message-template-activity',
  imports: [DatePipe, MessageTemplateTitlePipe, NumberPipe, TextPipe],
  templateUrl: './message-template-activity.html',
  styleUrl: './message-template-activity.scss',
})
export class MessageTemplateActivity {
  readonly messageTemplate = input.required<MessageTemplate>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Changed', at: this.messageTemplate().updatedAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
