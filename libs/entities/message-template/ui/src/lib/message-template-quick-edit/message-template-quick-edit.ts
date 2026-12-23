import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MESSAGE_TEMPLATE_CHANNEL_OPTIONS,
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MessageTemplate,
} from '@marketplace/entities/message-template/model';

/** The few things about one message that change often, without its whole form. */
@Component({
  selector: 'entity-message-template-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './message-template-quick-edit.html',
  styleUrl: './message-template-quick-edit.scss',
})
export class MessageTemplateQuickEdit {
  readonly messageTemplate = input.required<MessageTemplate>();
  /** Only what was changed. */
  readonly saved = output<Partial<MessageTemplate>>();

  private readonly start = computed(() => ({
    name: this.messageTemplate().name ?? '',
    purpose: this.messageTemplate().purpose ?? '',
    channel: this.messageTemplate().channel ?? '',
    topic: this.messageTemplate().topic ?? '',
    subject: this.messageTemplate().subject ?? '',
    preview: this.messageTemplate().preview ?? '',
    senderName: this.messageTemplate().senderName ?? '',
    replyTo: this.messageTemplate().replyTo ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly MESSAGE_TEMPLATE_PURPOSE_OPTIONS =
    MESSAGE_TEMPLATE_PURPOSE_OPTIONS;
  protected readonly MESSAGE_TEMPLATE_CHANNEL_OPTIONS =
    MESSAGE_TEMPLATE_CHANNEL_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      name: String(draft['name']),
      purpose: draft['purpose'] as MessageTemplate['purpose'],
      channel: draft['channel'] as MessageTemplate['channel'],
      topic: String(draft['topic']),
      subject: String(draft['subject']),
      preview: String(draft['preview']),
      senderName: String(draft['senderName']),
      replyTo: String(draft['replyTo']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
