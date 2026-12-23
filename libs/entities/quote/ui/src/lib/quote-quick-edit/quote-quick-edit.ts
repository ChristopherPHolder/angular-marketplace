import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { QUOTE_KIND_OPTIONS, Quote } from '@marketplace/entities/quote/model';

/** The few things about one quote that change often, without its whole form. */
@Component({
  selector: 'entity-quote-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './quote-quick-edit.html',
  styleUrl: './quote-quick-edit.scss',
})
export class QuoteQuickEdit {
  readonly quote = input.required<Quote>();
  /** Only what was changed. */
  readonly saved = output<Partial<Quote>>();

  private readonly start = computed(() => ({
    title: this.quote().title ?? '',
    provider: this.quote().provider ?? '',
    kind: this.quote().kind ?? '',
    total: this.quote().total?.amount ?? null,
    monthly: this.quote().monthly?.amount ?? null,
    interest: this.quote().interest ?? null,
    months: this.quote().months ?? null,
    conditions: this.quote().conditions ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly QUOTE_KIND_OPTIONS = QUOTE_KIND_OPTIONS;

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
      provider: String(draft['provider']),
      kind: draft['kind'] as Quote['kind'],
      total: {
        amount: Number(draft['total']),
        currency: this.quote().total?.currency ?? 'EUR',
      },
      monthly: {
        amount: Number(draft['monthly']),
        currency: this.quote().monthly?.currency ?? 'EUR',
      },
      interest: Number(draft['interest']),
      months: Number(draft['months']),
      conditions: String(draft['conditions']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
