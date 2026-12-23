import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { PLAN_PERIOD_OPTIONS, Plan } from '@marketplace/entities/plan/model';

/** The few things about one plan that change often, without its whole form. */
@Component({
  selector: 'entity-plan-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './plan-quick-edit.html',
  styleUrl: './plan-quick-edit.scss',
})
export class PlanQuickEdit {
  readonly plan = input.required<Plan>();
  /** Only what was changed. */
  readonly saved = output<Partial<Plan>>();

  private readonly start = computed(() => ({
    name: this.plan().name ?? '',
    summary: this.plan().summary ?? '',
    price: this.plan().price?.amount ?? null,
    period: this.plan().period ?? '',
    trialDays: this.plan().trialDays ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly PLAN_PERIOD_OPTIONS = PLAN_PERIOD_OPTIONS;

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
      summary: String(draft['summary']),
      price: {
        amount: Number(draft['price']),
        currency: this.plan().price?.currency ?? 'EUR',
      },
      period: draft['period'] as Plan['period'],
      trialDays: Number(draft['trialDays']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
