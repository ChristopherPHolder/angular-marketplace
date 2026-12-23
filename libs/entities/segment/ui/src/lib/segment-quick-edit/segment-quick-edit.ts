import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SEGMENT_MATCH_OPTIONS,
  Segment,
} from '@marketplace/entities/segment/model';

/** The few things about one segment that change often, without its whole form. */
@Component({
  selector: 'entity-segment-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './segment-quick-edit.html',
  styleUrl: './segment-quick-edit.scss',
})
export class SegmentQuickEdit {
  readonly segment = input.required<Segment>();
  /** Only what was changed. */
  readonly saved = output<Partial<Segment>>();

  private readonly start = computed(() => ({
    name: this.segment().name ?? '',
    description: this.segment().description ?? '',
    match: this.segment().match ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly SEGMENT_MATCH_OPTIONS = SEGMENT_MATCH_OPTIONS;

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
      description: String(draft['description']),
      match: draft['match'] as Segment['match'],
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
