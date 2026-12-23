import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  BUDGET_PERIOD_OPTIONS,
  Budget,
} from '@marketplace/entities/budget/model';

/** The few things about one budget that change often, without its whole form. */
@Component({
  selector: 'entity-budget-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './budget-quick-edit.html',
  styleUrl: './budget-quick-edit.scss',
})
export class BudgetQuickEdit {
  readonly budget = input.required<Budget>();
  /** Only what was changed. */
  readonly saved = output<Partial<Budget>>();

  private readonly start = computed(() => ({
    title: this.budget().title ?? '',
    team: this.budget().team ?? '',
    period: this.budget().period ?? '',
    amount: this.budget().amount?.amount ?? null,
    warnAt: this.budget().warnAt ?? null,
    startsAt: (this.budget().startsAt ?? '').slice(0, 10),
    endsAt: (this.budget().endsAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly BUDGET_PERIOD_OPTIONS = BUDGET_PERIOD_OPTIONS;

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
      team: String(draft['team']),
      period: draft['period'] as Budget['period'],
      amount: {
        amount: Number(draft['amount']),
        currency: this.budget().amount?.currency ?? 'EUR',
      },
      warnAt: Number(draft['warnAt']),
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
