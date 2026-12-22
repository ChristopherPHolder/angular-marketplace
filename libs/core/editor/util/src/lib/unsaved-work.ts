import {
  DOCUMENT,
  DestroyRef,
  Service,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CanDeactivateFn } from '@angular/router';

/**
 * Knows whether somebody would lose something by leaving. An editor says so
 * where it is created, and shows `<core-leave-question />`:
 *
 * ```ts
 * inject(UnsavedWork).watch(() => this.isChanged());
 * ```
 *
 * Its address has `canDeactivate: [unsavedGuard]`.
 */
@Service()
export class UnsavedWork {
  private readonly editors = signal<readonly (() => boolean)[]>([]);
  private readonly asking = signal<((leave: boolean) => void) | undefined>(
    undefined,
  );

  readonly hasSome = computed(() => this.editors().some((is) => is()));
  readonly isAsking = computed(() => Boolean(this.asking()));

  constructor() {
    const window = inject(DOCUMENT).defaultView;
    // Closing the tab: browsers ask in words of their own.
    const hold = (event: BeforeUnloadEvent) => {
      if (this.hasSome()) event.preventDefault();
    };
    window?.addEventListener?.('beforeunload', hold);
    inject(DestroyRef).onDestroy(() =>
      window?.removeEventListener?.('beforeunload', hold),
    );
  }

  /** Until whoever calls it is gone. Call it where `inject()` works. */
  watch(isUnsaved: () => boolean): void {
    this.editors.update((all) => [...all, isUnsaved]);
    inject(DestroyRef).onDestroy(() => {
      this.editors.update((all) => all.filter((one) => one !== isUnsaved));
      this.decide(true);
    });
  }

  /** Asks only when something would be lost. */
  mayLeave(): boolean | Promise<boolean> {
    if (!this.hasSome()) return true;
    this.decide(false);
    return new Promise((resolve) => this.asking.set(resolve));
  }

  decide(leave: boolean): void {
    this.asking()?.(leave);
    this.asking.set(undefined);
  }
}

/** Keeps somebody on an editor until they say that their changes can go. */
export const unsavedGuard: CanDeactivateFn<unknown> = () =>
  inject(UnsavedWork).mayLeave();
