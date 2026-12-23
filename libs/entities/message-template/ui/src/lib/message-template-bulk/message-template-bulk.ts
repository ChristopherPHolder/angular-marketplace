import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MESSAGE_TEMPLATE_STATUSES,
  MessageTemplate,
  nextMessageTemplateStatuses,
} from '@marketplace/entities/message-template/model';

import { MessageTemplateLabel } from '../message-template-label/message-template-label';
import { MessageTemplateTitlePipe } from '../message-template-title-pipe';

/** Tick several messages to take them out as a table or move them on together. */
@Component({
  selector: 'entity-message-template-bulk',
  imports: [
    MessageTemplateLabel,
    MessageTemplateTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './message-template-bulk.html',
  styleUrl: './message-template-bulk.scss',
})
export class MessageTemplateBulk {
  readonly messageTemplates = input.required<readonly MessageTemplate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: MessageTemplate['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.messageTemplates().filter(({ id }) =>
      this.chosen().has(id),
    );
    return MESSAGE_TEMPLATE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextMessageTemplateStatuses(one).includes(value)),
    );
  });

  protected move(status: MessageTemplate['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.messageTemplates().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'purpose',
      'channel',
      'sent',
      'updatedAt',
      'opened',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.messageTemplates()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
