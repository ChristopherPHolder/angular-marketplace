import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Select } from '@marketplace/design-system/select';
import { USER_STATUSES } from '@marketplace/entities/user/model';
import { FilterDraft } from '@marketplace/interactions/applying-filters';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'insights-repeat-buyers-page-filter-bar',
  imports: [Button, FilterDraft, Select, TextPipe],
  template: `<form
    [interactionApplyingFilters]="filters()"
    #draft="interactionApplyingFilters"
    (applied)="filtersChange.emit({ ...$event })"
  >
    <select
      dsSelect
      [attr.aria-label]="'Status' | text"
      [value]="draft.draft().status"
      (valueChange)="draft.change({ status: $event })"
    >
      <option value="">{{ 'Status: any' | text }}</option>
      @for (option of statusOptions; track option.value) {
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
export class RepeatBuyersPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters = input.required<Readonly<Record<'status', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();

  protected readonly statusOptions = USER_STATUSES;
}
