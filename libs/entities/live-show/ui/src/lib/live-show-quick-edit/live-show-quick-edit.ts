import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';

/** The few things about one live show that change often, without its whole form. */
@Component({
  selector: 'entity-live-show-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './live-show-quick-edit.html',
  styleUrl: './live-show-quick-edit.scss',
})
export class LiveShowQuickEdit {
  readonly liveShow = input.required<LiveShow>();
  /** Only what was changed. */
  readonly saved = output<Partial<LiveShow>>();

  private readonly start = computed(() => ({
    title: this.liveShow().title ?? '',
    description: this.liveShow().description ?? '',
    startsAt: (this.liveShow().startsAt ?? '').slice(0, 10),
    minutes: this.liveShow().minutes ?? null,
    chat: this.liveShow().chat ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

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
      description: String(draft['description']),
      startsAt: String(draft['startsAt']),
      minutes: Number(draft['minutes']),
      chat: Boolean(draft['chat']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
