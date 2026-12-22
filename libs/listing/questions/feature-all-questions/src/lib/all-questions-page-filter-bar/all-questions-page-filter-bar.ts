import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { QuestionsFilter } from '@marketplace/listing/questions/ui';

/** What was chosen, by the name it has in the address. Empty means anything. */
export interface AllQuestionsPageFilters {
  readonly status: string;
}

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'listing-all-questions-page-filter-bar',
  imports: [Button, FilterDraft, QuestionsFilter, TextPipe],
  template: `<form
    [interactionApplyingFilters]="filters()"
    #draft="interactionApplyingFilters"
    (applied)="filtersChange.emit({ ...$event })"
  >
    <listing-questions-filter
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
    select {
      flex: 0 1 12rem;
    }
  `,
})
export class AllQuestionsPageFilterBar {
  readonly filters = input.required<AllQuestionsPageFilters>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();
}
