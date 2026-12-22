import {
  DestroyRef,
  Signal,
  computed,
  inject,
  linkedSignal,
} from '@angular/core';
import { ApplyingChoice } from './applying-filters';

export interface FilterDraftOptions<Filters> {
  /** What the results show now, usually read from the address. */
  readonly applied: Signal<Filters>;
  readonly choice: Signal<ApplyingChoice>;
  readonly apply: (filters: Filters) => void;
  /** For `at-once`: how long to wait for the next change, in milliseconds. */
  readonly patience?: number;
}

export interface FilterDraft<Filters> {
  /** What the checkboxes and sliders show. */
  readonly draft: Signal<Filters>;
  readonly hasChanges: Signal<boolean>;
  /** Whether people need a button to see the results. */
  readonly needsButton: Signal<boolean>;
  /** The filters to count results for, or `undefined` when nobody would see it. */
  readonly toCount: Signal<Filters | undefined>;
  change(filters: Filters): void;
  apply(): void;
  /** Back to what the results show. */
  discard(): void;
}

/**
 * Keeps what somebody is choosing apart from what is applied. It starts over
 * whenever something else changes the applied filters, such as the back button.
 * Call it where `inject()` works.
 */
export function filterDraft<Filters extends object>({
  applied,
  choice,
  apply: applyFilters,
  patience = 300,
}: FilterDraftOptions<Filters>): FilterDraft<Filters> {
  const draft = linkedSignal(() => applied());
  const hasChanges = computed(
    () => JSON.stringify(draft()) !== JSON.stringify(applied()),
  );
  let timer: ReturnType<typeof setTimeout> | undefined;
  inject(DestroyRef).onDestroy(() => clearTimeout(timer));

  const apply = () => {
    clearTimeout(timer);
    if (hasChanges()) applyFilters(draft());
  };

  return {
    draft: draft.asReadonly(),
    hasChanges,
    needsButton: computed(() => choice() !== 'at-once'),
    toCount: computed(() =>
      choice() === 'with-a-result-count' ? draft() : undefined,
    ),
    change(filters) {
      draft.set(filters);
      clearTimeout(timer);
      // Three quick clicks are one search.
      if (choice() === 'at-once') timer = setTimeout(apply, patience);
    },
    apply,
    discard() {
      clearTimeout(timer);
      draft.set(applied());
    },
  };
}
