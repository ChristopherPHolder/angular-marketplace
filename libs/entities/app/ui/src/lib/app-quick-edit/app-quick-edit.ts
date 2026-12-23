import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  App,
} from '@marketplace/entities/app/model';

/** The few things about one app that change often, without its whole form. */
@Component({
  selector: 'entity-app-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './app-quick-edit.html',
  styleUrl: './app-quick-edit.scss',
})
export class AppQuickEdit {
  readonly app = input.required<App>();
  /** Only what was changed. */
  readonly saved = output<Partial<App>>();

  private readonly start = computed(() => ({
    name: this.app().name ?? '',
    summary: this.app().summary ?? '',
    description: this.app().description ?? '',
    category: this.app().category ?? '',
    pricing: this.app().pricing ?? '',
    price: this.app().price?.amount ?? null,
    website: this.app().website ?? '',
    privacyAddress: this.app().privacyAddress ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly APP_CATEGORY_OPTIONS = APP_CATEGORY_OPTIONS;
  protected readonly APP_PRICING_OPTIONS = APP_PRICING_OPTIONS;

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
      description: String(draft['description']),
      category: draft['category'] as App['category'],
      pricing: draft['pricing'] as App['pricing'],
      price: {
        amount: Number(draft['price']),
        currency: this.app().price?.currency ?? 'EUR',
      },
      website: String(draft['website']),
      privacyAddress: String(draft['privacyAddress']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
