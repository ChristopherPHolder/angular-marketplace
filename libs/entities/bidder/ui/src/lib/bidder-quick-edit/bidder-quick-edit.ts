import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { BIDDER_WAY_OPTIONS, Bidder } from '@marketplace/entities/bidder/model';

/** The few things about one bidder that change often, without its whole form. */
@Component({
  selector: 'entity-bidder-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './bidder-quick-edit.html',
  styleUrl: './bidder-quick-edit.scss',
})
export class BidderQuickEdit {
  readonly bidder = input.required<Bidder>();
  /** Only what was changed. */
  readonly saved = output<Partial<Bidder>>();

  private readonly start = computed(() => ({
    paddle: this.bidder().paddle ?? '',
    way: this.bidder().way ?? '',
    limit: this.bidder().limit?.amount ?? null,
    depositPaid: this.bidder().depositPaid ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly BIDDER_WAY_OPTIONS = BIDDER_WAY_OPTIONS;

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
      paddle: String(draft['paddle']),
      way: draft['way'] as Bidder['way'],
      limit: {
        amount: Number(draft['limit']),
        currency: this.bidder().limit?.currency ?? 'EUR',
      },
      depositPaid: Boolean(draft['depositPaid']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
