import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PeopleStore } from '@marketplace/product/people/data-access';
import { TeamListCarousel } from '../team-list-carousel/team-list-carousel';
import { TeamListOptions, readTeamListOptions } from '../team-list-options';
import { TeamListRecord } from '../team-list-record';
import { TeamListRows } from '../team-list-rows/team-list-rows';

/** The people behind the offer. */
@Component({
  selector: 'product-team-list-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    TeamListCarousel,
    TeamListRows,
    TextPipe,
  ],
  templateUrl: './team-list-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class TeamListWidget {
  private readonly widget = injectWidget<TeamListOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PeopleStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readTeamListOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([who = '', role = '', since = '']): TeamListRecord => ({
            who,
            role,
            since: Number(since),
          }),
        )
      : [],
  );
}
