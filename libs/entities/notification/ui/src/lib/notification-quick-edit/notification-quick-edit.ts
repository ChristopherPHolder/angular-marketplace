import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_TONE_OPTIONS,
  Notification,
} from '@marketplace/entities/notification/model';

/** The few things about one notification that change often, without its whole form. */
@Component({
  selector: 'entity-notification-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './notification-quick-edit.html',
  styleUrl: './notification-quick-edit.scss',
})
export class NotificationQuickEdit {
  readonly notification = input.required<Notification>();
  /** Only what was changed. */
  readonly saved = output<Partial<Notification>>();

  private readonly start = computed(() => ({
    title: this.notification().title ?? '',
    text: this.notification().text ?? '',
    topic: this.notification().topic ?? '',
    tone: this.notification().tone ?? '',
    channel: this.notification().channel ?? '',
    link: this.notification().link ?? '',
    readAt: (this.notification().readAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly NOTIFICATION_TONE_OPTIONS = NOTIFICATION_TONE_OPTIONS;
  protected readonly NOTIFICATION_CHANNEL_OPTIONS =
    NOTIFICATION_CHANNEL_OPTIONS;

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
      title: String(draft['title']),
      text: String(draft['text']),
      topic: String(draft['topic']),
      tone: draft['tone'] as Notification['tone'],
      channel: draft['channel'] as Notification['channel'],
      link: String(draft['link']),
      readAt: String(draft['readAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
