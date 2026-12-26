import { Component, computed, inject, input, output } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { NextSteps } from '@marketplace/core/processes/ui';
import { NextStep } from '@marketplace/core/processes/util';
import { readSearch } from '@marketplace/core/search/util';
import { Badge } from '@marketplace/design-system/badge';
import { Switch } from '@marketplace/design-system/switch';
import {
  SavedSearch,
  SavedSearchStatus,
  isNewIn,
} from '@marketplace/entities/saved-search/model';
import { SharedPicture } from '@marketplace/interactions/changing-page';
import { ActiveFilterValue } from '@marketplace/search/filters/ui';
import { activeFilters } from '@marketplace/search/filters/util';
import {
  Newest,
  countNew,
  placeOf,
} from '@marketplace/search/saved-searches/util';

/** Its name says these already. */
const IN_THE_NAME = ['categoryId', 'type'];

/** One saved search: what for, what came since the last look, and whether we tell them. */
@Component({
  selector: 'search-saved-search-card',
  imports: [
    ActiveFilterValue,
    Badge,
    MarketLink,
    MediaImage,
    NextSteps,
    SharedPicture,
    Switch,
    TextPipe,
  ],
  templateUrl: './saved-search-card.html',
  styleUrl: './saved-search-card.scss',
})
export class SavedSearchCard {
  readonly search = input.required<SavedSearch>();
  /** Unknown while it loads. */
  readonly newest = input<Newest>();
  readonly busy = input(false);
  readonly opened = output();
  readonly moved = output<SavedSearchStatus>();
  readonly removed = output();

  private readonly market = inject(MarketStore);
  private readonly modules = inject(Modules);
  protected readonly remove: readonly NextStep[] = [
    { value: 'remove', label: 'Remove', isFinal: true },
  ];

  protected readonly place = computed(() =>
    placeOf(this.search().query, this.modules.isOn('discovery/categories')),
  );
  protected readonly filters = computed(() =>
    activeFilters(
      readSearch(this.search().query).filters,
      this.market.configuration(),
    ).filter(({ name }) => !IN_THE_NAME.includes(name)),
  );
  protected readonly fresh = computed(() => {
    const newest = this.newest();
    return newest ? countNew(this.search(), newest) : 0;
  });
  protected readonly shown = computed(() =>
    (this.newest()?.shown ?? []).map((one) => ({
      ...one,
      isNew: isNewIn(this.search(), one.publishedAt),
    })),
  );
}
