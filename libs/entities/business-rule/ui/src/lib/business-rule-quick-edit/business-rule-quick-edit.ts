import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_AREA_OPTIONS,
  BusinessRule,
} from '@marketplace/entities/business-rule/model';

/** The few things about one rule that change often, without its whole form. */
@Component({
  selector: 'entity-business-rule-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './business-rule-quick-edit.html',
  styleUrl: './business-rule-quick-edit.scss',
})
export class BusinessRuleQuickEdit {
  readonly businessRule = input.required<BusinessRule>();
  /** Only what was changed. */
  readonly saved = output<Partial<BusinessRule>>();

  private readonly start = computed(() => ({
    name: this.businessRule().name ?? '',
    area: this.businessRule().area ?? '',
    condition: this.businessRule().condition ?? '',
    outcome: this.businessRule().outcome ?? '',
    priority: this.businessRule().priority ?? null,
    validFrom: (this.businessRule().validFrom ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly BUSINESS_RULE_AREA_OPTIONS = BUSINESS_RULE_AREA_OPTIONS;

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
      area: draft['area'] as BusinessRule['area'],
      condition: String(draft['condition']),
      outcome: String(draft['outcome']),
      priority: Number(draft['priority']),
      validFrom: String(draft['validFrom']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
