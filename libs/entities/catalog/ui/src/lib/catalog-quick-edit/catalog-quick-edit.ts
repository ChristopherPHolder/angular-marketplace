import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CATALOG_LANGUAGE_OPTIONS,
  Catalog,
} from '@marketplace/entities/catalog/model';

/** The few things about one catalog that change often, without its whole form. */
@Component({
  selector: 'entity-catalog-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './catalog-quick-edit.html',
  styleUrl: './catalog-quick-edit.scss',
})
export class CatalogQuickEdit {
  readonly catalog = input.required<Catalog>();
  /** Only what was changed. */
  readonly saved = output<Partial<Catalog>>();

  private readonly start = computed(() => ({
    name: this.catalog().name ?? '',
    summary: this.catalog().summary ?? '',
    language: this.catalog().language ?? '',
    validUntil: (this.catalog().validUntil ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly CATALOG_LANGUAGE_OPTIONS = CATALOG_LANGUAGE_OPTIONS;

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
      language: draft['language'] as Catalog['language'],
      validUntil: String(draft['validUntil']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
