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

/** Up to four messages next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-message-template-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MessageTemplateTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './message-template-comparison.html',
  styleUrl: './message-template-comparison.scss',
})
export class MessageTemplateComparison {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.messageTemplates()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.messageTemplates().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    sent: [...this.compared()].sort((a, b) => (b.sent ?? 0) - (a.sent ?? 0))[0]
      ?.id,
    opened: [...this.compared()].sort(
      (a, b) => (b.opened ?? 0) - (a.opened ?? 0),
    )[0]?.id,
    clicked: [...this.compared()].sort(
      (a, b) => (b.clicked ?? 0) - (a.clicked ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof MessageTemplate): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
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
