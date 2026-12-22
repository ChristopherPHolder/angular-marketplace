import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { CategoriesFilter } from '@marketplace/discovery/categories/ui';
import { FilterDraft } from '@marketplace/interactions/applying-filters';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'discovery-category-index-page-filter-bar',
  imports: [Button, CategoriesFilter, FilterDraft, TextPipe],
  template: `<form
    [interactionApplyingFilters]="filters()"
    #draft="interactionApplyingFilters"
    (applied)="filtersChange.emit({ ...$event })"
  >
    <discovery-categories-filter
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
export class CategoryIndexPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters = input.required<Readonly<Record<'status', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();
}
