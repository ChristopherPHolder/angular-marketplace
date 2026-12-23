import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { GUIDE_KIND_OPTIONS, Guide } from '@marketplace/entities/guide/model';

/** The few things about one guide that change often, without its whole form. */
@Component({
  selector: 'entity-guide-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './guide-quick-edit.html',
  styleUrl: './guide-quick-edit.scss',
})
export class GuideQuickEdit {
  readonly guide = input.required<Guide>();
  /** Only what was changed. */
  readonly saved = output<Partial<Guide>>();

  private readonly start = computed(() => ({
    title: this.guide().title ?? '',
    summary: this.guide().summary ?? '',
    topic: this.guide().topic ?? '',
    kind: this.guide().kind ?? '',
    authorName: this.guide().authorName ?? '',
    minutes: this.guide().minutes ?? null,
    startsAt: (this.guide().startsAt ?? '').slice(0, 10),
    place: this.guide().place ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly GUIDE_KIND_OPTIONS = GUIDE_KIND_OPTIONS;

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
      summary: String(draft['summary']),
      topic: String(draft['topic']),
      kind: draft['kind'] as Guide['kind'],
      authorName: String(draft['authorName']),
      minutes: Number(draft['minutes']),
      startsAt: String(draft['startsAt']),
      place: String(draft['place']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
