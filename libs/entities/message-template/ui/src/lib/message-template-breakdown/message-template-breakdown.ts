import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MESSAGE_TEMPLATE_STATUSES,
  MessageTemplate,
} from '@marketplace/entities/message-template/model';

/** How many messages there are of each kind and what they add up to. */
@Component({
  selector: 'entity-message-template-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './message-template-breakdown.html',
  styleUrl: './message-template-breakdown.scss',
})
export class MessageTemplateBreakdown {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'purpose' | 'channel'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? MESSAGE_TEMPLATE_STATUSES
        : by === 'purpose'
          ? MESSAGE_TEMPLATE_PURPOSE_OPTIONS
          : MESSAGE_TEMPLATE_CHANNEL_OPTIONS;
    const all = this.messageTemplates();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.sent ?? 0), 0),
      };
    });
  });
}
