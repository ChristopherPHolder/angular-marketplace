import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CONVERSATION_KIND_OPTIONS,
  Conversation,
} from '@marketplace/entities/conversation/model';

/** The few things about one conversation that change often, without its whole form. */
@Component({
  selector: 'entity-conversation-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './conversation-quick-edit.html',
  styleUrl: './conversation-quick-edit.scss',
})
export class ConversationQuickEdit {
  readonly conversation = input.required<Conversation>();
  /** Only what was changed. */
  readonly saved = output<Partial<Conversation>>();

  private readonly start = computed(() => ({
    subject: this.conversation().subject ?? '',
    kind: this.conversation().kind ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly CONVERSATION_KIND_OPTIONS = CONVERSATION_KIND_OPTIONS;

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
      subject: String(draft['subject']),
      kind: draft['kind'] as Conversation['kind'],
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
