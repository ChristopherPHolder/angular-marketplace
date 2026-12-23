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
  APPROVAL_RULE_STATUSES,
  ApprovalRule,
  nextApprovalRuleStatuses,
} from '@marketplace/entities/approval-rule/model';

import { ApprovalRuleLabel } from '../approval-rule-label/approval-rule-label';
import { ApprovalRuleTitlePipe } from '../approval-rule-title-pipe';

/** Tick several approval rules to take them out as a table or move them on together. */
@Component({
  selector: 'entity-approval-rule-bulk',
  imports: [ApprovalRuleLabel, ApprovalRuleTitlePipe, NumberPipe, TextPipe],
  templateUrl: './approval-rule-bulk.html',
  styleUrl: './approval-rule-bulk.scss',
})
export class ApprovalRuleBulk {
  readonly approvalRules = input.required<readonly ApprovalRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: ApprovalRule['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.approvalRules().filter(({ id }) =>
      this.chosen().has(id),
    );
    return APPROVAL_RULE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextApprovalRuleStatuses(one).includes(value)),
    );
  });

  protected move(status: ApprovalRule['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.approvalRules().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'subject',
      'threshold',
      'steps',
      'name',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.approvalRules()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
