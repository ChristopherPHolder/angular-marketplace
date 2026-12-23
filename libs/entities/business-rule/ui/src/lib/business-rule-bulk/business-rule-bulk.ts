import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_STATUSES,
  BusinessRule,
  nextBusinessRuleStatuses,
} from '@marketplace/entities/business-rule/model';

import { BusinessRuleLabel } from '../business-rule-label/business-rule-label';
import { BusinessRuleTitlePipe } from '../business-rule-title-pipe';

/** Tick several rules to take them out as a table or move them on together. */
@Component({
  selector: 'entity-business-rule-bulk',
  imports: [BusinessRuleLabel, BusinessRuleTitlePipe, NumberPipe, TextPipe],
  templateUrl: './business-rule-bulk.html',
  styleUrl: './business-rule-bulk.scss',
})
export class BusinessRuleBulk {
  readonly businessRules = input.required<readonly BusinessRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: BusinessRule['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.businessRules().filter(({ id }) =>
      this.chosen().has(id),
    );
    return BUSINESS_RULE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextBusinessRuleStatuses(one).includes(value)),
    );
  });

  protected move(status: BusinessRule['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.businessRules().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'area',
      'priority',
      'validFrom',
      'matches',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.businessRules()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
