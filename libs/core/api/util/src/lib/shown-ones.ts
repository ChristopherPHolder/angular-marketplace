import { DestroyRef, ResourceRef, inject } from '@angular/core';

/**
 * What pages show right now, for a store that changes things: whoever shows the
 * one that was changed sees it at once, without asking for it again.
 */
export class ShownOnes<T extends { readonly id: string }> {
  private readonly shown = new Set<ResourceRef<T | undefined>>();

  /** Until whoever shows it is gone. Call it where `inject()` works. */
  add(one: ResourceRef<T | undefined>): ResourceRef<T | undefined> {
    this.shown.add(one);
    inject(DestroyRef).onDestroy(() => this.shown.delete(one));
    return one;
  }

  replace(changed: T): void {
    for (const one of this.shown) {
      const id = one.hasValue() ? one.value()?.id : undefined;
      if (id === changed.id) one.set(changed);
    }
  }
}
