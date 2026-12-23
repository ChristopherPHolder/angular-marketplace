import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  POLICY_AREA_OPTIONS,
  Policy,
} from '@marketplace/entities/policy/model';

/** The few things about one policy that change often, without its whole form. */
@Component({
  selector: 'entity-policy-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './policy-quick-edit.html',
  styleUrl: './policy-quick-edit.scss',
})
export class PolicyQuickEdit {
  readonly policy = input.required<Policy>();
  /** Only what was changed. */
  readonly saved = output<Partial<Policy>>();

  private readonly start = computed(() => ({
    title: this.policy().title ?? '',
    area: this.policy().area ?? '',
    summary: this.policy().summary ?? '',
    effectiveAt: (this.policy().effectiveAt ?? '').slice(0, 10),
    reviewAt: (this.policy().reviewAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly POLICY_AREA_OPTIONS = POLICY_AREA_OPTIONS;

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
      area: draft['area'] as Policy['area'],
      summary: String(draft['summary']),
      effectiveAt: String(draft['effectiveAt']),
      reviewAt: String(draft['reviewAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
