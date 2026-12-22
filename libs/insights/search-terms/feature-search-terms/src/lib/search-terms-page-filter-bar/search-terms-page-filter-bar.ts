import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Select } from '@marketplace/design-system/select';
import {
  METRIC_GROUP_OPTIONS,
  METRIC_UNIT_OPTIONS,
} from '@marketplace/entities/metric/model';
import { FilterDraft } from '@marketplace/interactions/applying-filters';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'insights-search-terms-page-filter-bar',
  imports: [Button, FilterDraft, Select, TextPipe],
  templateUrl: './search-terms-page-filter-bar.html',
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
export class SearchTermsPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters =
    input.required<Readonly<Record<'group' | 'unit', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();

  protected readonly groupOptions = METRIC_GROUP_OPTIONS;
  protected readonly unitOptions = METRIC_UNIT_OPTIONS;
}
