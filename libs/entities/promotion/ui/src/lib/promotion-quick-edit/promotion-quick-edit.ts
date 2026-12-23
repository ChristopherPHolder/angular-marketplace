import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  PROMOTION_KIND_OPTIONS,
  Promotion,
} from '@marketplace/entities/promotion/model';

/** The few things about one promotion that change often, without its whole form. */
@Component({
  selector: 'entity-promotion-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './promotion-quick-edit.html',
  styleUrl: './promotion-quick-edit.scss',
})
export class PromotionQuickEdit {
  readonly promotion = input.required<Promotion>();
  /** Only what was changed. */
  readonly saved = output<Partial<Promotion>>();

  private readonly start = computed(() => ({
    name: this.promotion().name ?? '',
    code: this.promotion().code ?? '',
    kind: this.promotion().kind ?? '',
    percentage: this.promotion().percentage ?? null,
    amount: this.promotion().amount?.amount ?? null,
    minimum: this.promotion().minimum?.amount ?? null,
    terms: this.promotion().terms ?? '',
    limit: this.promotion().limit ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly PROMOTION_KIND_OPTIONS = PROMOTION_KIND_OPTIONS;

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
      code: String(draft['code']),
      kind: draft['kind'] as Promotion['kind'],
      percentage: Number(draft['percentage']),
      amount: {
        amount: Number(draft['amount']),
        currency: this.promotion().amount?.currency ?? 'EUR',
      },
      minimum: {
        amount: Number(draft['minimum']),
        currency: this.promotion().minimum?.currency ?? 'EUR',
      },
      terms: String(draft['terms']),
      limit: Number(draft['limit']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
