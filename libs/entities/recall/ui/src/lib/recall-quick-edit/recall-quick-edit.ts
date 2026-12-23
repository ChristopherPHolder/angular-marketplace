import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  Recall,
} from '@marketplace/entities/recall/model';

/** The few things about one recall that change often, without its whole form. */
@Component({
  selector: 'entity-recall-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './recall-quick-edit.html',
  styleUrl: './recall-quick-edit.scss',
})
export class RecallQuickEdit {
  readonly recall = input.required<Recall>();
  /** Only what was changed. */
  readonly saved = output<Partial<Recall>>();

  private readonly start = computed(() => ({
    title: this.recall().title ?? '',
    risk: this.recall().risk ?? '',
    reason: this.recall().reason ?? '',
    instructions: this.recall().instructions ?? '',
    remedy: this.recall().remedy ?? '',
    sold: this.recall().sold ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly RECALL_RISK_OPTIONS = RECALL_RISK_OPTIONS;
  protected readonly RECALL_REMEDY_OPTIONS = RECALL_REMEDY_OPTIONS;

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
      risk: draft['risk'] as Recall['risk'],
      reason: String(draft['reason']),
      instructions: String(draft['instructions']),
      remedy: draft['remedy'] as Recall['remedy'],
      sold: Number(draft['sold']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
