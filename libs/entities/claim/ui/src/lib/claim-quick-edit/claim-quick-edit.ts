import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
  Claim,
} from '@marketplace/entities/claim/model';

/** The few things about one claim that change often, without its whole form. */
@Component({
  selector: 'entity-claim-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './claim-quick-edit.html',
  styleUrl: './claim-quick-edit.scss',
})
export class ClaimQuickEdit {
  readonly claim = input.required<Claim>();
  /** Only what was changed. */
  readonly saved = output<Partial<Claim>>();

  private readonly start = computed(() => ({
    subject: this.claim().subject ?? '',
    description: this.claim().description ?? '',
    reason: this.claim().reason ?? '',
    wish: this.claim().wish ?? '',
    amount: this.claim().amount?.amount ?? null,
    decision: this.claim().decision ?? '',
    answerBy: (this.claim().answerBy ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly CLAIM_REASON_OPTIONS = CLAIM_REASON_OPTIONS;
  protected readonly CLAIM_WISH_OPTIONS = CLAIM_WISH_OPTIONS;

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
      subject: String(draft['subject']),
      description: String(draft['description']),
      reason: draft['reason'] as Claim['reason'],
      wish: draft['wish'] as Claim['wish'],
      amount: {
        amount: Number(draft['amount']),
        currency: this.claim().amount?.currency ?? 'EUR',
      },
      decision: String(draft['decision']),
      answerBy: String(draft['answerBy']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
