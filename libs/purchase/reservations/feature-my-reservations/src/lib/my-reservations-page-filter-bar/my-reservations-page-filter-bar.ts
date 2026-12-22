import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { ReservationsFilter } from '@marketplace/purchase/reservations/ui';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'purchase-my-reservations-page-filter-bar',
  imports: [Button, FilterDraft, ReservationsFilter, TextPipe],
  template: `<form
    [interactionApplyingFilters]="filters()"
    #draft="interactionApplyingFilters"
    (applied)="filtersChange.emit({ ...$event })"
  >
    <purchase-reservations-filter
      [value]="draft.draft().status"
      (valueChange)="draft.change({ status: $event })"
    />
    @if (draft.needsButton() && draft.hasChanges()) {
      <button type="submit" dsButton size="small">
        {{ 'Show these' | text }}
      </button>
    }
  </form>`,
  styles: `
    form {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 5);
    }
  `,
})
export class MyReservationsPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters = input.required<Readonly<Record<'status', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();
}
