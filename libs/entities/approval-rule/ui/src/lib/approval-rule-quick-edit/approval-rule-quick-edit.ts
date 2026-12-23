import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  APPROVAL_RULE_SUBJECT_OPTIONS,
  ApprovalRule,
} from '@marketplace/entities/approval-rule/model';

/** The few things about one approval rule that change often, without its whole form. */
@Component({
  selector: 'entity-approval-rule-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './approval-rule-quick-edit.html',
  styleUrl: './approval-rule-quick-edit.scss',
})
export class ApprovalRuleQuickEdit {
  readonly approvalRule = input.required<ApprovalRule>();
  /** Only what was changed. */
  readonly saved = output<Partial<ApprovalRule>>();

  private readonly start = computed(() => ({
    name: this.approvalRule().name ?? '',
    subject: this.approvalRule().subject ?? '',
    threshold: this.approvalRule().threshold?.amount ?? null,
    steps: this.approvalRule().steps ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly APPROVAL_RULE_SUBJECT_OPTIONS =
    APPROVAL_RULE_SUBJECT_OPTIONS;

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
      subject: draft['subject'] as ApprovalRule['subject'],
      threshold: {
        amount: Number(draft['threshold']),
        currency: this.approvalRule().threshold?.currency ?? 'EUR',
      },
      steps: Number(draft['steps']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
