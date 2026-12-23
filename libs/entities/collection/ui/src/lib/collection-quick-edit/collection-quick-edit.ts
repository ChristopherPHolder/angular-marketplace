import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  COLLECTION_KIND_OPTIONS,
  Collection,
} from '@marketplace/entities/collection/model';

/** The few things about one collection that change often, without its whole form. */
@Component({
  selector: 'entity-collection-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './collection-quick-edit.html',
  styleUrl: './collection-quick-edit.scss',
})
export class CollectionQuickEdit {
  readonly collection = input.required<Collection>();
  /** Only what was changed. */
  readonly saved = output<Partial<Collection>>();

  private readonly start = computed(() => ({
    name: this.collection().name ?? '',
    description: this.collection().description ?? '',
    curator: this.collection().curator ?? '',
    kind: this.collection().kind ?? '',
    featured: this.collection().featured ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly COLLECTION_KIND_OPTIONS = COLLECTION_KIND_OPTIONS;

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
      description: String(draft['description']),
      curator: String(draft['curator']),
      kind: draft['kind'] as Collection['kind'],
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
