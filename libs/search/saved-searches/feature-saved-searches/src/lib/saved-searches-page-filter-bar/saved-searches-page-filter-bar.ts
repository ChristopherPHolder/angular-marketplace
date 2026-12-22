import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Select } from '@marketplace/design-system/select';
import {
  NOTIFICATION_CHANNEL_OPTIONS,
  NOTIFICATION_TONE_OPTIONS,
} from '@marketplace/entities/notification/model';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { SavedSearchesFilter } from '@marketplace/search/saved-searches/ui';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'search-saved-searches-page-filter-bar',
  imports: [Button, FilterDraft, SavedSearchesFilter, Select, TextPipe],
  templateUrl: './saved-searches-page-filter-bar.html',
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
export class SavedSearchesPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters =
    input.required<Readonly<Record<'status' | 'tone' | 'channel', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();

  protected readonly toneOptions = NOTIFICATION_TONE_OPTIONS;
  protected readonly channelOptions = NOTIFICATION_CHANNEL_OPTIONS;
}
