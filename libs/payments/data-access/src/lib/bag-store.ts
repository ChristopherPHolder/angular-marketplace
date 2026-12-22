import { computed, Injectable, signal } from '@angular/core';

export interface BagItem {
  readonly id: string;
  readonly name: string;
  readonly price: number;
}

/** What the visitor is buying, whichever marketplace it came from. */
@Injectable({ providedIn: 'root' })
export class BagStore {
  private readonly state = signal<readonly BagItem[]>([]);

  readonly items = this.state.asReadonly();
  readonly count = computed(() => this.state().length);
  readonly total = computed(() =>
    this.state().reduce((sum, item) => sum + item.price, 0),
  );

  /** Every item is one of a kind, so adding it twice does nothing. */
  add(item: BagItem): void {
    this.state.update((items) =>
      items.some(({ id }) => id === item.id) ? items : [...items, item],
    );
  }

  remove(id: string): void {
    this.state.update((items) => items.filter((item) => item.id !== id));
  }
}
