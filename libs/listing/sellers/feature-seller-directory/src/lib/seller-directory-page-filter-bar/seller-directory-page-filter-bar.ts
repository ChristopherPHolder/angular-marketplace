import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Select } from '@marketplace/design-system/select';
import { SELLER_KIND_OPTIONS } from '@marketplace/entities/seller/model';
import { FilterDraft } from '@marketplace/interactions/applying-filters';

/** What was chosen, by the name it has in the address. Empty means anything. */
export interface SellerDirectoryPageFilters {
  readonly kind: string;
}

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'listing-seller-directory-page-filter-bar',
  imports: [Button, FilterDraft, Select, TextPipe],
  template: `<form
    [interactionApplyingFilters]="filters()"
    #draft="interactionApplyingFilters"
    (applied)="filtersChange.emit({ ...$event })"
  >
    <select
      dsSelect
      [attr.aria-label]="'Kind' | text"
      [value]="draft.draft().kind"
      (valueChange)="draft.change({ kind: $event })"
    >
      <option value="">{{ 'Kind: any' | text }}</option>
      @for (option of kindOptions; track option.value) {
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
export class SellerDirectoryPageFilterBar {
  readonly filters = input.required<SellerDirectoryPageFilters>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();

  protected readonly kindOptions = SELLER_KIND_OPTIONS;
}
