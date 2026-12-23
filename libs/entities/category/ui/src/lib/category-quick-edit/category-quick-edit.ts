import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Category } from '@marketplace/entities/category/model';

/** The few things about one category that change often, without its whole form. */
@Component({
  selector: 'entity-category-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './category-quick-edit.html',
  styleUrl: './category-quick-edit.scss',
})
export class CategoryQuickEdit {
  readonly category = input.required<Category>();
  /** Only what was changed. */
  readonly saved = output<Partial<Category>>();

  private readonly start = computed(() => ({
    name: this.category().name ?? '',
    path: this.category().path ?? '',
    description: this.category().description ?? '',
    featured: this.category().featured ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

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
      path: String(draft['path']),
      description: String(draft['description']),
      featured: Boolean(draft['featured']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
