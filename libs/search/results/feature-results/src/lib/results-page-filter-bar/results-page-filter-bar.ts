import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Select } from '@marketplace/design-system/select';
import { LISTING_SALE_MODE_OPTIONS } from '@marketplace/entities/listing/model';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { ResultsFilter } from '@marketplace/search/results/ui';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'search-results-page-filter-bar',
  imports: [Button, FilterDraft, ResultsFilter, Select, TextPipe],
  template: `<form
    [interactionApplyingFilters]="filters()"
    #draft="interactionApplyingFilters"
    (applied)="filtersChange.emit({ ...$event })"
  >
    <search-results-filter
      [value]="draft.draft().status"
      (valueChange)="draft.change({ status: $event })"
    />
    <select
      dsSelect
      [attr.aria-label]="'Sold by' | text"
      [value]="draft.draft().saleMode"
      (valueChange)="draft.change({ saleMode: $event })"
    >
      <option value="">{{ 'Sold by: any' | text }}</option>
      @for (option of saleModeOptions; track option.value) {
        <option [value]="option.value">{{ option.label | text }}</option>
      }
    </select>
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
    select {
      flex: 0 1 12rem;
    }
  `,
})
export class ResultsPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters =
    input.required<Readonly<Record<'status' | 'saleMode', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();

  protected readonly saleModeOptions = LISTING_SALE_MODE_OPTIONS;
}
