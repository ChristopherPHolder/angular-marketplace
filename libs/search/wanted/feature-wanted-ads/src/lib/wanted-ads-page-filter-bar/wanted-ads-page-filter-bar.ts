import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { WantedFilter } from '@marketplace/search/wanted/ui';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'search-wanted-ads-page-filter-bar',
  imports: [Button, FilterDraft, TextPipe, WantedFilter],
  template: `<form
    [interactionApplyingFilters]="filters()"
    #draft="interactionApplyingFilters"
    (applied)="filtersChange.emit({ ...$event })"
  >
    <search-wanted-filter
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
export class WantedAdsPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters = input.required<Readonly<Record<'status', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();
}
