import {
  DestroyRef,
  Directive,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { Interactions } from '@marketplace/core/interactions/util';
import { ApplyingChoice, applyingFilters } from '../applying-filters';

/** Three quick clicks are one search. In milliseconds. */
const PATIENCE = 300;

/**
 * For the panel with the filters. Keeps what somebody is choosing apart from
 * what the results show, and says when to apply it:
 *
 * ```html
 * <form
 *   [interactionApplyingFilters]="query.filters()"
 *   #filters="interactionApplyingFilters"
 *   (applied)="query.show($event)"
 * >
 *   <ds-checkbox
 *     [checked]="filters.draft().isNew"
 *     (checkedChange)="filters.change({ isNew: $event })"
 *   />
 *   @if (filters.needsButton()) {
 *     <button>Show results</button>
 *   }
 * </form>
 * ```
 *
 * It starts over whenever something else changes the filters, such as the back
 * button. In a form, the submit button applies and the reset button discards.
 */
@Directive({
  selector: '[interactionApplyingFilters]',
  exportAs: 'interactionApplyingFilters',
  host: {
    '(submit)': '$event.preventDefault(); apply()',
    '(reset)': '$event.preventDefault(); discard()',
  },
})
export class FilterDraft<Filters extends object> {
  private readonly interactions = inject(Interactions);

  /** What the results show now, usually read from the address. */
  readonly interactionApplyingFilters = input.required<Filters>();
  /** Overrules what the market chose, for these filters only. */
  readonly choice = input<ApplyingChoice>();

  /** Show the results for these. */
  readonly applied = output<Filters>();

  private readonly used = computed(
    () => this.choice() ?? this.interactions.choice(applyingFilters),
  );
  private readonly edited = linkedSignal(() =>
    this.interactionApplyingFilters(),
  );
  private timer?: ReturnType<typeof setTimeout>;

  /** What the checkboxes and sliders show. */
  readonly draft = this.edited.asReadonly();
  readonly hasChanges = computed(
    () =>
      JSON.stringify(this.draft()) !==
      JSON.stringify(this.interactionApplyingFilters()),
  );
  readonly needsButton = computed(() => this.used() !== 'at-once');
  /** To count results for and show on the button, or `undefined` when nobody would see it. */
  readonly toCount = computed(() =>
    this.used() === 'with-a-result-count' ? this.draft() : undefined,
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  change(changes: Partial<Filters>): void {
    this.edited.update((filters) => ({ ...filters, ...changes }));
    clearTimeout(this.timer);
    if (this.used() === 'at-once') {
      this.timer = setTimeout(() => this.apply(), PATIENCE);
    }
  }

  apply(): void {
    clearTimeout(this.timer);
    if (this.hasChanges()) this.applied.emit(this.draft());
  }

  /** Back to what the results show. */
  discard(): void {
    clearTimeout(this.timer);
    this.edited.set(this.interactionApplyingFilters());
  }
}
