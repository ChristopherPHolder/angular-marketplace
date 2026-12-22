import { Signal, computed, signal } from '@angular/core';
import { LayoutItem } from '@marketplace/core/layout/util';
import { AccordionOptions } from './accordion-options';

/** Remembers which parts are open. Until someone touches one, the market decides. */
export class OpenParts {
  private readonly touched = signal<readonly string[] | undefined>(undefined);
  private readonly open = computed(
    () =>
      this.touched() ??
      (this.settings().openFirst ? this.items().slice(0, 1) : []).map(
        ({ id }) => id,
      ),
  );

  readonly all = computed(() =>
    this.items().every(({ id }) => this.open().includes(id)),
  );

  constructor(
    private readonly items: Signal<readonly LayoutItem[]>,
    private readonly settings: Signal<AccordionOptions>,
  ) {}

  has(id: string): boolean {
    return this.open().includes(id);
  }

  toggle(id: string): void {
    if (this.has(id)) {
      this.touched.set(this.open().filter((other) => other !== id));
    } else {
      this.show(id);
    }
  }

  show(id: string): void {
    this.touched.set(this.settings().several ? [...this.open(), id] : [id]);
  }

  toggleAll(): void {
    this.touched.set(this.all() ? [] : this.items().map(({ id }) => id));
  }
}
